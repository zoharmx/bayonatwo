'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Phone, Mail, MapPin, Clock, Star, MessageCircle, Calculator, Calendar, Users, Award, Shield, CheckCircle, Car } from 'lucide-react'
import ChatBot from '@/components/ChatBot'
import BlogSection from '@/components/BlogSection'
import CompensationCalculator from '@/components/CompensationCalculator'
import TestimonialsSection from '@/components/TestimonialsSection'
import AppointmentScheduler from '@/components/AppointmentScheduler'
import OptimizedImage from '@/components/OptimizedImage'

export default function Home() {
  const [language, setLanguage] = useState<'en' | 'es'>('en')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    caseType: '',
    description: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showCalculator, setShowCalculator] = useState(false)
  const [showAppointment, setShowAppointment] = useState(false)

  const translations = {
    en: {
      title: "Bayona Law Group",
      tagline: "Premier Personal Injury Attorneys",
      phone: "1 (323) 632-3061",
      email: "eberbayona@gmail.com",
      address: "19800 MacArthur Blvd, Ste 300, Irvine, CA 92612",
      hours: "Open 24/7",
      freeConsultation: "Free Case Evaluation",
      contactUs: "Contact Us",
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      caseType: "Case Type",
      description: "Case Description",
      submit: "Get Free Consultation",
      submitting: "Submitting...",
      success: "Thank you! We'll contact you shortly.",
      services: "Our Services",
      about: "About Bayona Law",
      testimonials: "Client Testimonials",
      contact: "Contact Us",
      practiceAreas: "Practice Areas",
      carAccidents: "Car Accidents",
      motorcycleAccidents: "Motorcycle Accidents",
      truckAccidents: "Truck Accidents",
      pedestrianAccidents: "Pedestrian Accidents",
      slipAndFall: "Slip & Fall",
      wrongfulDeath: "Wrongful Death",
      millionDollarResults: "Million Dollar Results",
      experiencedAttorney: "10+ Years Experience",
      freeCaseEval: "Free Case Evaluation",
      bilingualService: "Bilingual Service",
      results: "Results",
      aboutText: "Eber Bayona is a distinguished trial attorney with over 10 years of experience fighting for the rights of accident victims. With a proven track record of multi-million dollar settlements, Eber has successfully represented clients throughout California and beyond.",
      experienceTitle: "Extensive Experience",
      experienceText: "Practiced law Pro-Hoc Vice in Florida, Arizona, Washington, New York, and Illinois.",
      educationTitle: "Education",
      education: "Western State College of Law (Juris Doctor) • Tufts University (International Relations)",
      communityTitle: "Community Involvement",
      communityText: "Board member of the Biddy Mason Charitable Foundation of the First A.M.E. Church, the oldest black church in Los Angeles."
    },
    es: {
      title: "Bayona Law Group",
      tagline: "Abogados de Lesiones Personales de Primera Clase",
      phone: "1 (323) 632-3061",
      email: "eberbayona@gmail.com",
      address: "19800 MacArthur Blvd, Ste 300, Irvine, CA 92612",
      hours: "Abierto 24/7",
      freeConsultation: "Evaluación Gratuita de Caso",
      contactUs: "Contáctanos",
      name: "Nombre Completo",
      email: "Correo Electrónico",
      phone: "Número de Teléfono",
      caseType: "Tipo de Caso",
      description: "Descripción del Caso",
      submit: "Obtener Consulta Gratuita",
      submitting: "Enviando...",
      success: "¡Gracias! Nos pondremos en contacto shortly.",
      services: "Nuestros Servicios",
      about: "Acerca de Bayona Law",
      testimonials: "Testimonios de Clientes",
      contact: "Contáctanos",
      practiceAreas: "Áreas de Práctica",
      carAccidents: "Accidentes de Auto",
      motorcycleAccidents: "Accidentes de Motocicleta",
      truckAccidents: "Accidentes de Camión",
      pedestrianAccidents: "Accidentes de Peatón",
      slipAndFall: "Resbalones y Caídas",
      wrongfulDeath: "Muerte por Negligencia",
      millionDollarResults: "Resultados de Millones de Dólares",
      experiencedAttorney: "10+ Años de Experiencia",
      freeCaseEval: "Evaluación Gratuita de Caso",
      bilingualService: "Servicio Bilingüe",
      results: "Resultados",
      aboutText: "Eber Bayona es un distinguido abogado litigante con más de 10 años de experiencia luchando por los derechos de las víctimas de accidentes. Con un historial comprobado de acuerdos de varios millones de dólares, Eber ha representado exitosamente clientes en toda California y más allá.",
      experienceTitle: "Experiencia Extensa",
      experienceText: "Ejerció la ley Pro-Hoc Vice en Florida, Arizona, Washington, Nueva York e Illinois.",
      educationTitle: "Educación",
      education: "Western State College of Law (Juris Doctor) • Tufts University (Relaciones Internacionales)",
      communityTitle: "Participación Comunitaria",
      communityText: "Miembro de la junta de la Biddy Mason Charitable Foundation de la First A.M.E. Church, la iglesia negra más antigua de Los Ángeles."
    }
  }

  const t = translations[language]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/lead', {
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
        setFormData({ name: '', email: '', phone: '', caseType: '', description: '' })
        setTimeout(() => setShowSuccess(false), 5000)
      }
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{t.title}</h1>
                <p className="text-sm text-gray-600">{t.tagline}</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-6">
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors">{t.services}</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">{t.about}</a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 transition-colors">{t.testimonials}</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">{t.contact}</a>
              <button
                onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
                className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
              >
                {language === 'en' ? 'ES' : 'EN'}
              </button>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Phone className="w-4 h-4 mr-2" />
                {t.phone}
              </Button>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              <div className="space-y-1">
                <div className="w-6 h-0.5 bg-gray-600"></div>
                <div className="w-6 h-0.5 bg-gray-600"></div>
                <div className="w-6 h-0.5 bg-gray-600"></div>
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <div className="flex flex-col space-y-3">
                <a href="#services" className="text-gray-700 hover:text-blue-600">{t.services}</a>
                <a href="#about" className="text-gray-700 hover:text-blue-600">{t.about}</a>
                <a href="#testimonials" className="text-gray-700 hover:text-blue-600">{t.testimonials}</a>
                <a href="#contact" className="text-gray-700 hover:text-blue-600">{t.contact}</a>
                <button
                  onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 self-start"
                >
                  {language === 'en' ? 'ES' : 'EN'}
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                {language === 'en' ? "Fight for Your Rights" : "Lucha por Tus Derechos"}
              </h2>
              <p className="text-xl mb-8 text-blue-100">
                {language === 'en' 
                  ? "Experienced personal injury attorneys dedicated to getting you the compensation you deserve."
                  : "Abogados experimentados de lesiones personales dedicados a obtener la compensación que mereces."
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  <Phone className="w-5 h-5 mr-2" />
                  {t.freeConsultation}
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {language === 'en' ? "Live Chat" : "Chat en Vivo"}
                </Button>
              </div>
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {t.hours}
                </div>
                <div className="flex items-center">
                  <Shield className="w-4 h-4 mr-1" />
                  {t.freeCaseEval}
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  {t.bilingualService}
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="hidden md:block">
                <div className="relative rounded-lg overflow-hidden shadow-2xl">
                  <OptimizedImage
                    src="/images/eber-bayona-formal.jpg"
                    alt="Eber Bayona - Trial Attorney"
                    width={600}
                    height={400}
                    className="w-full h-auto"
                    priority={true}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-xl p-4 hidden lg:block">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">$14.5M+</p>
                      <p className="text-sm text-gray-600">
                        {language === 'en' ? "Largest Settlement" : "Acuerdo Más Grande"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">$14.5M+</div>
              <div className="text-gray-600">{language === 'en' ? "Largest Settlement" : "Acuerdo Más Grande"}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">{language === 'en' ? "Cases Won" : "Casos Ganados"}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">10+</div>
              <div className="text-gray-600">{language === 'en' ? "Years Experience" : "Años de Experiencia"}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
              <div className="text-gray-600">{language === 'en' ? "Available" : "Disponible"}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Form */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <OptimizedImage
                  src="/images/client-consultation.jpg"
                  alt="Client consultation meeting"
                  width={500}
                  height={400}
                  className="rounded-lg shadow-xl"
                />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-6">
                  {language === 'en' ? "Get Your Free Case Evaluation" : "Obtén tu Evaluación Gratuita de Caso"}
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  {language === 'en' 
                    ? "Don't wait. Get the compensation you deserve. Contact us now for a free, no-obligation consultation."
                    : "No esperes. Obtén la compensación que mereces. Contáctanos ahora para una consulta gratuita sin compromiso."
                  }
                </p>
                <Card className="bg-gray-50">
                  <CardContent className="pt-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <Input
                        name="name"
                        placeholder={t.name}
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                      <Input
                        name="email"
                        type="email"
                        placeholder={t.email}
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                      <Input
                        name="phone"
                        placeholder={t.phone}
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                      <select
                        name="caseType"
                        value={formData.caseType}
                        onChange={handleInputChange}
                        required
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">{t.caseType}</option>
                        <option value="car-accident">{t.carAccidents}</option>
                        <option value="motorcycle-accident">{t.motorcycleAccidents}</option>
                        <option value="truck-accident">{t.truckAccidents}</option>
                        <option value="pedestrian-accident">{t.pedestrianAccidents}</option>
                        <option value="slip-fall">{t.slipAndFall}</option>
                        <option value="wrongful-death">{t.wrongfulDeath}</option>
                      </select>
                      <Textarea
                        name="description"
                        placeholder={t.description}
                        value={formData.description}
                        onChange={handleInputChange}
                        rows={3}
                      />
                      <Button 
                        type="submit" 
                        className="w-full bg-blue-600 hover:bg-blue-700"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? t.submitting : t.submit}
                      </Button>
                    </form>
                    {showSuccess && (
                      <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md text-green-700 text-sm">
                        {t.success}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section id="services" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.practiceAreas}</h2>
            <p className="text-xl text-gray-600">
              {language === 'en' 
                ? "We specialize in all types of personal injury cases"
                : "Nos especializamos en todo tipo de casos de lesiones personales"
              }
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: Car, 
                title: t.carAccidents, 
                desc: language === 'en' ? "Car, truck, and motorcycle accidents" : "Accidentes de auto, camión y motocicleta",
                image: "/images/car-accident.jpg"
              },
              { 
                icon: Users, 
                title: t.pedestrianAccidents, 
                desc: language === 'en' ? "Pedestrian and bicycle accidents" : "Accidentes de peatones y bicicletas",
                image: "/images/legal-victory.jpg"
              },
              { 
                icon: Shield, 
                title: t.slipAndFall, 
                desc: language === 'en' ? "Premises liability and slip & fall" : "Responsabilidad de predios y resbalones",
                image: "/images/justice-symbol.jpg"
              },
              { 
                icon: Award, 
                title: t.wrongfulDeath, 
                desc: language === 'en' ? "Wrongful death and fatal accidents" : "Muerte por negligencia y accidentes fatales",
                image: "/images/settlement-success.jpg"
              },
              { 
                icon: Calculator, 
                title: language === 'en' ? "Compensation Calculator" : "Calculadora de Compensación", 
                desc: language === 'en' ? "Estimate your case value" : "Estima el valor de tu caso", 
                action: () => setShowCalculator(true),
                image: "/images/compensation-docs.jpg"
              },
              { 
                icon: Calendar, 
                title: language === 'en' ? "Schedule Consultation" : "Agendar Consulta", 
                desc: language === 'en' ? "Book your free consultation" : "Reserva tu consulta gratuita", 
                action: () => setShowAppointment(true),
                image: "/images/client-consultation.jpg"
              }
            ].map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer group overflow-hidden" onClick={service.action}>
                <div className="relative h-40 overflow-hidden">
                  <OptimizedImage
                    src={service.image}
                    alt={service.title}
                    width={400}
                    height={160}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mb-2">
                      <service.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{t.about}</h2>
              <p className="text-lg text-gray-700 mb-6">{t.aboutText}</p>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{t.experienceTitle}</h3>
                  <p className="text-gray-600">{t.experienceText}</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-2">{t.educationTitle}</h3>
                  <p className="text-gray-600">{t.education}</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-2">{t.communityTitle}</h3>
                  <p className="text-gray-600">{t.communityText}</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="rounded-lg overflow-hidden shadow-xl">
                <OptimizedImage
                  src="/images/press-conference.jpg"
                  alt="Eber Bayona at press conference"
                  width={500}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <OptimizedImage
                    src="/images/eber-bayona-professional.jpg"
                    alt="Eber Bayona professional portrait"
                    width={240}
                    height={200}
                    className="w-full h-auto"
                  />
                </div>
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <OptimizedImage
                    src="/images/justice-symbol.jpg"
                    alt="Justice symbol with gavel and law books"
                    width={240}
                    height={200}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {language === 'en' ? "Why Choose Bayona Law?" : "¿Por qué elegir Bayona Law?"}
            </h2>
            <p className="text-xl text-gray-600">
              {language === 'en' 
                ? "Experience the difference with our proven track record and client-focused approach"
                : "Experimenta la diferencia con nuestro historial comprobado y enfoque centrado en el cliente"
              }
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              { 
                icon: CheckCircle, 
                text: language === 'en' ? "Proven track record of multi-million dollar settlements" : "Historial comprobado de acuerdos de varios millones",
                image: "/images/settlement-success.jpg"
              },
              { 
                icon: CheckCircle, 
                text: language === 'en' ? "Personal attention to every case" : "Atención personal a cada caso",
                image: "/images/client-consultation.jpg"
              },
              { 
                icon: CheckCircle, 
                text: language === 'en' ? "No fee unless we win" : "Sin honorarios a menos que ganemos",
                image: "/images/legal-victory.jpg"
              },
              { 
                icon: CheckCircle, 
                text: language === 'en' ? "Bilingual legal representation" : "Representación legal bilingüe",
                image: "/images/legal-team.jpg"
              },
              { 
                icon: CheckCircle, 
                text: language === 'en' ? "Available 24/7 for emergencies" : "Disponible 24/7 para emergencias",
                image: "/images/law-office.jpg"
              },
              { 
                icon: CheckCircle, 
                text: language === 'en' ? "10+ years of trial experience" : "10+ años de experiencia en juicios",
                image: "/images/justice-symbol.jpg"
              }
            ].map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow group">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <OptimizedImage
                    src={item.image}
                    alt={item.text}
                    width={400}
                    height={200}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <CardContent className="pt-4">
                  <div className="flex items-start space-x-3">
                    <item.icon className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item.text}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection language={language} />

      {/* Blog Section */}
      <BlogSection language={language} />

      {/* Calculator Modal */}
      {showCalculator && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">
                  {language === 'en' ? 'Compensation Calculator' : 'Calculadora de Compensación'}
                </h2>
                <Button
                  variant="ghost"
                  onClick={() => setShowCalculator(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ×
                </Button>
              </div>
              <CompensationCalculator language={language} />
            </div>
          </div>
        </div>
      )}

      {/* Appointment Modal */}
      {showAppointment && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">
                  {language === 'en' ? 'Schedule Consultation' : 'Agendar Consulta'}
                </h2>
                <Button
                  variant="ghost"
                  onClick={() => setShowAppointment(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ×
                </Button>
              </div>
              <AppointmentScheduler 
                language={language} 
                onAppointmentScheduled={() => setShowAppointment(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.contact}</h2>
            <p className="text-xl text-gray-600">
              {language === 'en' 
                ? "Ready to fight for your rights? Contact us today."
                : "¿Listo para luchar por tus derechos? Contáctanos hoy."
              }
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <div className="rounded-lg overflow-hidden shadow-xl mb-8">
                <OptimizedImage
                  src="/images/law-firm-exterior.jpg"
                  alt="Bayona Law Group office exterior in Irvine, California"
                  width={600}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <OptimizedImage
                    src="/images/law-office.jpg"
                    alt="Modern law office interior"
                    width={280}
                    height={200}
                    className="w-full h-auto"
                  />
                </div>
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <OptimizedImage
                    src="/images/legal-team.jpg"
                    alt="Legal team collaboration"
                    width={280}
                    height={200}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="grid md:grid-cols-3 gap-8">
                <Card>
                  <CardContent className="pt-6 text-center">
                    <Phone className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">{language === 'en' ? "Call Us" : "Llámanos"}</h3>
                    <p className="text-gray-600">{t.phone}</p>
                    <p className="text-sm text-gray-500 mt-2">{t.hours}</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="pt-6 text-center">
                    <Mail className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">{language === 'en' ? "Email Us" : "Envíanos un Correo"}</h3>
                    <p className="text-gray-600">{t.email}</p>
                    <p className="text-sm text-gray-500 mt-2">{language === 'en' ? "Quick response guaranteed" : "Respuesta rápida garantizada"}</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="pt-6 text-center">
                    <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">{language === 'en' ? "Visit Us" : "Visítanos"}</h3>
                    <p className="text-gray-600">{t.address}</p>
                    <p className="text-sm text-gray-500 mt-2">{language === 'en' ? "By appointment only" : "Solo con cita previa"}</p>
                  </CardContent>
                </Card>
              </div>
              
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-semibold mb-4 text-blue-900">
                    {language === 'en' ? "Office Hours" : "Horario de Oficina"}
                  </h3>
                  <div className="space-y-2 text-blue-800">
                    <div className="flex justify-between">
                      <span>{language === 'en' ? "Monday - Friday" : "Lunes - Viernes"}</span>
                      <span className="font-semibold">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{language === 'en' ? "Saturday" : "Sábado"}</span>
                      <span className="font-semibold">10:00 AM - 2:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{language === 'en' ? "Sunday" : "Domingo"}</span>
                      <span className="font-semibold">{language === 'en' ? "Closed" : "Cerrado"}</span>
                    </div>
                    <div className="mt-4 p-3 bg-blue-100 rounded-lg">
                      <p className="text-sm text-blue-900 font-medium">
                        {language === 'en' ? "🚨 Emergency calls available 24/7" : "🚨 Llamadas de emergencia disponibles 24/7"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">B</span>
                </div>
                <span className="font-bold text-lg">Bayona Law Group</span>
              </div>
              <p className="text-gray-400">
                {language === 'en' 
                  ? "Dedicated to fighting for the rights of accident victims."
                  : "Dedicados a luchar por los derechos de las víctimas de accidentes."
                }
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">{t.practiceAreas}</h4>
              <ul className="space-y-2 text-gray-400">
                <li>{t.carAccidents}</li>
                <li>{t.motorcycleAccidents}</li>
                <li>{t.truckAccidents}</li>
                <li>{t.pedestrianAccidents}</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">{language === 'en' ? "Quick Links" : "Enlaces Rápidos"}</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-white">{t.about}</a></li>
                <li><a href="#testimonials" className="hover:text-white">{t.testimonials}</a></li>
                <li><a href="#contact" className="hover:text-white">{t.contact}</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">{language === 'en' ? "Contact Info" : "Información de Contacto"}</h4>
              <div className="space-y-2 text-gray-400">
                <p>{t.phone}</p>
                <p>{t.email}</p>
                <p>{t.address}</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Bayona Law Group. {language === 'en' ? "All rights reserved." : "Todos los derechos reservados."}</p>
          </div>
        </div>
      </footer>
      
      {/* Chat Bot */}
      <ChatBot language={language} />
    </div>
  )
}