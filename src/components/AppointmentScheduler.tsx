'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Calendar, Clock, User, Mail, Phone, CheckCircle } from 'lucide-react'

interface AppointmentSchedulerProps {
  language: 'en' | 'es'
  onAppointmentScheduled?: () => void
}

export default function AppointmentScheduler({ language, onAppointmentScheduled }: AppointmentSchedulerProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    caseType: '',
    notes: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const translations = {
    en: {
      title: "Schedule Your Free Consultation",
      description: "Choose a convenient time for your free case evaluation",
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      preferredDate: "Preferred Date",
      preferredTime: "Preferred Time",
      caseType: "Case Type",
      notes: "Additional Notes",
      submit: "Schedule Appointment",
      submitting: "Scheduling...",
      success: "Appointment scheduled successfully! We'll send you a confirmation shortly.",
      timeSlots: {
        morning: "Morning (9AM - 12PM)",
        afternoon: "Afternoon (12PM - 5PM)",
        evening: "Evening (5PM - 7PM)"
      },
      caseTypes: {
        'car-accident': "Car Accident",
        'motorcycle-accident': "Motorcycle Accident",
        'truck-accident': "Truck Accident",
        'pedestrian-accident': "Pedestrian Accident",
        'slip-fall': "Slip & Fall",
        'wrongful-death': "Wrongful Death",
        'other': "Other"
      }
    },
    es: {
      title: "Agenda tu Consulta Gratuita",
      description: "Elige una hora conveniente para tu evaluación gratuita de caso",
      name: "Nombre Completo",
      email: "Correo Electrónico",
      phone: "Número de Teléfono",
      preferredDate: "Fecha Preferida",
      preferredTime: "Hora Preferida",
      caseType: "Tipo de Caso",
      notes: "Notas Adicionales",
      submit: "Agendar Cita",
      submitting: "Agendando...",
      success: "¡Cita agendada exitosamente! Te enviaremos una confirmación shortly.",
      timeSlots: {
        morning: "Mañana (9AM - 12PM)",
        afternoon: "Tarde (12PM - 5PM)",
        evening: "Noche (5PM - 7PM)"
      },
      caseTypes: {
        'car-accident': "Accidente de Auto",
        'motorcycle-accident': "Accidente de Motocicleta",
        'truck-accident': "Accidente de Camión",
        'pedestrian-accident': "Accidente de Peatón",
        'slip-fall': "Resbalón y Caída",
        'wrongful-death': "Muerte por Negligencia",
        'other': "Otro"
      }
    }
  }

  const t = translations[language]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/appointment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          language
        }),
      })

      if (response.ok) {
        setShowSuccess(true)
        setFormData({
          name: '',
          email: '',
          phone: '',
          preferredDate: '',
          preferredTime: '',
          caseType: '',
          notes: ''
        })
        setTimeout(() => {
          setShowSuccess(false)
          onAppointmentScheduled?.()
        }, 3000)
      }
    } catch (error) {
      console.error('Error scheduling appointment:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Get tomorrow's date as minimum
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-600" />
          {t.title}
        </CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <User className="w-4 h-4" />
                {t.name}
              </label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder={t.name}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {t.email}
              </label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder={t.email}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Phone className="w-4 h-4" />
                {t.phone}
              </label>
              <Input
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                placeholder={t.phone}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">{t.caseType}</label>
              <select
                name="caseType"
                value={formData.caseType}
                onChange={handleInputChange}
                required
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">{t.caseType}</option>
                {Object.entries(t.caseTypes).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {t.preferredDate}
              </label>
              <Input
                name="preferredDate"
                type="date"
                value={formData.preferredDate}
                onChange={handleInputChange}
                required
                min={minDate}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {t.preferredTime}
              </label>
              <select
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleInputChange}
                required
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">{t.preferredTime}</option>
                <option value="morning">{t.timeSlots.morning}</option>
                <option value="afternoon">{t.timeSlots.afternoon}</option>
                <option value="evening">{t.timeSlots.evening}</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">{t.notes}</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows={3}
              placeholder={t.notes}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={isSubmitting}
          >
            {isSubmitting ? t.submitting : t.submit}
          </Button>

          {showSuccess && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-md">
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle className="w-5 h-5" />
                <span>{t.success}</span>
              </div>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  )
}