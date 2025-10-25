import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { twilio } from 'twilio'
import ZAI from 'z-ai-web-dev-sdk'

const accountSid = process.env.TWILIO_ACCOUNT_SID
const authToken = process.env.TWILIO_AUTH_TOKEN
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER
const targetPhoneNumber = process.env.TARGET_PHONE_NUMBER || '+13236323061' // Eber Bayona's number

const client = twilio(accountSid, authToken)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, caseType, description, language } = body

    // Validate required fields
    if (!name || !email || !phone || !caseType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Save lead to database
    const lead = await db.lead.create({
      data: {
        name,
        email,
        phone,
        caseType,
        description: description || '',
        language: language || 'en',
        status: 'new',
        whatsappSent: false
      }
    })

    // Send WhatsApp message
    try {
      const message = language === 'es' 
        ? `🚨 *NUEVO LEAD DE BAYONA LAW* 🚨\n\n👤 *Nombre:* ${name}\n📧 *Email:* ${email}\n📱 *Teléfono:* ${phone}\n⚖️ *Tipo de Caso:* ${caseType}\n📝 *Descripción:* ${description || 'No proporcionada'}\n\n¡Contactar lo antes posible!`
        : `🚨 *NEW LEAD FROM BAYONA LAW* 🚨\n\n👤 *Name:* ${name}\n📧 *Email:* ${email}\n📱 *Phone:* ${phone}\n⚖️ *Case Type:* ${caseType}\n📝 *Description:* ${description || 'Not provided'}\n\nContact ASAP!`

      if (twilioPhoneNumber && targetPhoneNumber) {
        await client.messages.create({
          body: message,
          from: `whatsapp:${twilioPhoneNumber}`,
          to: `whatsapp:${targetPhoneNumber}`
        })

        // Update lead to mark WhatsApp as sent
        await db.lead.update({
          where: { id: lead.id },
          data: { whatsappSent: true }
        })
      }
    } catch (whatsappError) {
      console.error('Error sending WhatsApp message:', whatsappError)
      // Continue even if WhatsApp fails
    }

    // Use AI to categorize and prioritize the lead
    try {
      const zai = await ZAI.create()
      
      const aiPrompt = language === 'es'
        ? `Como asistente legal experto, analiza este lead y proporciona una recomendación:\n\nNombre: ${name}\nTipo de caso: ${caseType}\nDescripción: ${description}\n\nClasifica este lead en una escala de 1-10 de urgencia y proporciona una breve recomendación sobre cómo proceder.`
        : `As an expert legal assistant, analyze this lead and provide a recommendation:\n\nName: ${name}\nCase Type: ${caseType}\nDescription: ${description}\n\nClassify this lead on a scale of 1-10 for urgency and provide a brief recommendation on how to proceed.`

      const aiResponse = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: language === 'es' 
              ? 'Eres un asistente legal experto que evalúa leads de casos de lesiones personales.'
              : 'You are an expert legal assistant evaluating personal injury case leads.'
          },
          {
            role: 'user',
            content: aiPrompt
          }
        ],
        max_tokens: 200,
        temperature: 0.3
      })

      const aiRecommendation = aiResponse.choices[0]?.message?.content || ''
      
      // You could save this AI recommendation to the database or use it for lead scoring
      console.log('AI Recommendation:', aiRecommendation)
      
    } catch (aiError) {
      console.error('Error getting AI recommendation:', aiError)
      // Continue even if AI analysis fails
    }

    return NextResponse.json({ 
      success: true, 
      leadId: lead.id,
      message: language === 'es' 
        ? '¡Formulario enviado con éxito! Nos pondremos en contacto shortly.'
        : 'Form submitted successfully! We will contact you shortly.'
    })

  } catch (error) {
    console.error('Error processing lead:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}