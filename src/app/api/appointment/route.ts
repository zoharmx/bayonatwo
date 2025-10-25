import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { twilio } from 'twilio'
import ZAI from 'z-ai-web-dev-sdk'

const accountSid = process.env.TWILIO_ACCOUNT_SID
const authToken = process.env.TWILIO_AUTH_TOKEN
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER
const targetPhoneNumber = process.env.TARGET_PHONE_NUMBER || '+13236323061'

const client = twilio(accountSid, authToken)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, preferredDate, preferredTime, caseType, notes, language } = body

    // Validate required fields
    if (!name || !email || !phone || !preferredDate || !preferredTime || !caseType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Save appointment to database
    const appointment = await db.appointment.create({
      data: {
        name,
        email,
        phone,
        preferredDate: new Date(preferredDate),
        preferredTime,
        caseType,
        notes: notes || '',
        status: 'scheduled'
      }
    })

    // Send WhatsApp notification
    try {
      const message = language === 'es' 
        ? `🗓️ *NUEVA CITA AGENDADA* 🗓️\n\n👤 *Nombre:* ${name}\n📧 *Email:* ${email}\n📱 *Teléfono:* ${phone}\n📅 *Fecha:* ${preferredDate}\n⏰ *Hora:* ${preferredTime}\n⚖️ *Tipo de Caso:* ${caseType}\n📝 *Notas:* ${notes || 'No proporcionadas'}\n\n¡Confirmar y contactar al cliente!`
        : `🗓️ *NEW APPOINTMENT SCHEDULED* 🗓️\n\n👤 *Name:* ${name}\n📧 *Email:* ${email}\n📱 *Phone:* ${phone}\n📅 *Date:* ${preferredDate}\n⏰ *Time:* ${preferredTime}\n⚖️ *Case Type:* ${caseType}\n📝 *Notes:* ${notes || 'Not provided'}\n\nConfirm and contact the client!`

      if (twilioPhoneNumber && targetPhoneNumber) {
        await client.messages.create({
          body: message,
          from: `whatsapp:${twilioPhoneNumber}`,
          to: `whatsapp:${targetPhoneNumber}`
        })
      }
    } catch (whatsappError) {
      console.error('Error sending WhatsApp notification:', whatsappError)
    }

    // Use AI to prepare case assessment
    try {
      const zai = await ZAI.create()
      
      const aiPrompt = language === 'es'
        ? `Como asistente legal experto, prepara un breve resumen de evaluación para esta cita:\n\nNombre: ${name}\nTipo de caso: ${caseType}\nFecha: ${preferredDate}\nHora: ${preferredTime}\nNotas: ${notes}\n\nProporciona 3-4 preguntas clave que el abogado debería hacer durante la consulta.`
        : `As an expert legal assistant, prepare a brief assessment summary for this appointment:\n\nName: ${name}\nCase Type: ${caseType}\nDate: ${preferredDate}\nTime: ${preferredTime}\nNotes: ${notes}\n\nProvide 3-4 key questions the attorney should ask during the consultation.`

      const aiResponse = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: language === 'es' 
              ? 'Eres un asistente legal experto que prepara evaluaciones de casos.'
              : 'You are an expert legal assistant preparing case assessments.'
          },
          {
            role: 'user',
            content: aiPrompt
          }
        ],
        max_tokens: 250,
        temperature: 0.3
      })

      const aiAssessment = aiResponse.choices[0]?.message?.content || ''
      console.log('AI Assessment for appointment:', aiAssessment)
      
    } catch (aiError) {
      console.error('Error getting AI assessment:', aiError)
    }

    return NextResponse.json({ 
      success: true, 
      appointmentId: appointment.id,
      message: language === 'es' 
        ? '¡Cita agendada exitosamente! Nos pondremos en contacto para confirmar.'
        : 'Appointment scheduled successfully! We will contact you to confirm.'
    })

  } catch (error) {
    console.error('Error scheduling appointment:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}