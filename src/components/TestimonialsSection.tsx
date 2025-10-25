'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Star, Quote, ChevronLeft, ChevronRight, Users } from 'lucide-react'

interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  content: string
  caseType: string
  settlement?: string
  language: string
  featured: boolean
}

interface TestimonialsSectionProps {
  language: 'en' | 'es'
}

export default function TestimonialsSection({ language }: TestimonialsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Georgina J.',
      location: 'Madera, CA',
      rating: 5,
      content: language === 'en' 
        ? "Mr. Bayona handles his cases with detail and precision. Completely recommend his services!"
        : "El Sr. Bayona maneja sus casos con detalle y precisión. ¡Recomiendo completamente sus servicios!",
      caseType: 'Personal Injury',
      featured: true,
      language
    },
    {
      id: '2',
      name: 'Jay T.',
      location: 'Los Angeles, CA',
      rating: 5,
      content: language === 'en'
        ? "Attorney Eber Bayona is by far The Top Personal Injury Attorney in this Arena. His Expertise and Ability to Yield Best Results when Fighting on my Behalf easily surpassed any attorney I know..."
        : "El Abogado Eber Bayona es con diferencia el Mejor Abogado de Lesiones Personales en esta Arena. Su Experiencia y Capacidad para Obtener los Mejores Resultados al Luchar por mí superó fácilmente a cualquier abogado que conozco...",
      caseType: 'Motorcycle Accident',
      settlement: '$2.5 Million',
      featured: true,
      language
    },
    {
      id: '3',
      name: 'Maria Rodriguez',
      location: 'Santa Ana, CA',
      rating: 5,
      content: language === 'en'
        ? "After my car accident, I was lost and didn't know where to turn. Bayona Law Group took my case and fought for me every step of the way. They got me a settlement that covered all my medical bills and more."
        : "Después de mi accidente de auto, estaba perdida y no sabía a dónde acudir. Bayona Law Group tomó mi caso y luchó por mí en cada paso del camino. Consiguieron un acuerdo que cubrió todas mis facturas médicas y más.",
      caseType: 'Car Accident',
      settlement: '$850,000',
      featured: false,
      language
    },
    {
      id: '4',
      name: 'John Smith',
      location: 'Irvine, CA',
      rating: 5,
      content: language === 'en'
        ? "I was hit by a commercial truck while riding my motorcycle. The injuries were severe, but Bayona Law Group never gave up on my case. Their dedication resulted in a life-changing settlement."
        : "Fui golpeado por un camión comercial mientras conducía mi motocicleta. Las lesiones fueron graves, pero Bayona Law Group nunca se rindió en mi caso. Su dedicación resultó en un acuerdo que cambió mi vida.",
      caseType: 'Truck Accident',
      settlement: '$3.2 Million',
      featured: false,
      language
    },
    {
      id: '5',
      name: 'Patricia Chen',
      location: 'Newport Beach, CA',
      rating: 5,
      content: language === 'en'
        ? "As a pedestrian, I never thought I'd be in an accident. Bayona Law Group treated me with compassion and fought aggressively against the insurance companies. I couldn't have asked for better representation."
        : "Como peatón, nunca pensé que estaría en un accidente. Bayona Law Group me trató con compasión y luchó agresivamente contra las compañías de seguros. No podría haber pedido mejor representación.",
      caseType: 'Pedestrian Accident',
      settlement: '$1.5 Million',
      featured: false,
      language
    },
    {
      id: '6',
      name: 'Robert Johnson',
      location: 'Anaheim, CA',
      rating: 5,
      content: language === 'en'
        ? "I slipped and fell at a local store due to negligence. Bayona Law Group took on the big corporation and won. They made sure I was compensated for my injuries and lost wages."
        : "Resbalé y caí en una tienda local debido a negligencia. Bayona Law Group se enfrentó a la gran corporación y ganó. Se aseguraron de que fuera compensado por mis lesiones y salarios perdidos.",
      caseType: 'Slip & Fall',
      settlement: '$425,000',
      featured: false,
      language
    }
  ]

  const featuredTestimonials = testimonials.filter(t => t.featured)
  const allTestimonials = testimonials

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % allTestimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + allTestimonials.length) % allTestimonials.length)
  }

  const translations = {
    en: {
      title: "Client Success Stories",
      subtitle: "Real results from real clients we've helped",
      viewAll: "View All Testimonials",
      caseSettlement: "Case Settlement",
      rating: "Rating",
      navigation: {
        prev: "Previous",
        next: "Next"
      }
    },
    es: {
      title: "Historias de Éxito de Clientes",
      subtitle: "Resultados reales de clientes reales que hemos ayudado",
      viewAll: "Ver Todos los Testimonios",
      caseSettlement: "Acuerdo del Caso",
      rating: "Calificación",
      navigation: {
        prev: "Anterior",
        next: "Siguiente"
      }
    }
  }

  const t = translations[language]

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star 
        key={i} 
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
      />
    ))
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Users className="w-8 h-8 text-blue-600" />
            <h2 className="text-3xl md:text-4xl font-bold">{t.title}</h2>
          </div>
          <p className="text-xl text-gray-600">{t.subtitle}</p>
        </div>

        {/* Featured Testimonials */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {featuredTestimonials.map((testimonial) => (
            <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    {renderStars(testimonial.rating)}
                  </div>
                  <Quote className="w-8 h-8 text-blue-200" />
                </div>
                <p className="text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                    <p className="text-xs text-blue-600 mt-1">{testimonial.caseType}</p>
                  </div>
                  {testimonial.settlement && (
                    <div className="text-right">
                      <p className="text-xs text-gray-500">{t.caseSettlement}</p>
                      <p className="font-bold text-green-600">{testimonial.settlement}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardContent className="pt-8">
              <div className="relative">
                <div className="flex items-center justify-center mb-6">
                  {renderStars(allTestimonials[currentIndex].rating)}
                </div>
                
                <div className="text-center mb-8">
                  <Quote className="w-12 h-12 text-blue-300 mx-auto mb-4" />
                  <p className="text-xl text-gray-700 italic leading-relaxed max-w-3xl mx-auto">
                    "{allTestimonials[currentIndex].content}"
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-lg text-gray-900">
                      {allTestimonials[currentIndex].name}
                    </p>
                    <p className="text-gray-600">
                      {allTestimonials[currentIndex].location}
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-sm text-blue-600">
                        {allTestimonials[currentIndex].caseType}
                      </span>
                      {allTestimonials[currentIndex].settlement && (
                        <span className="text-sm font-bold text-green-600">
                          {allTestimonials[currentIndex].settlement}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={prevTestimonial}
                      className="rounded-full"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <div className="flex items-center gap-1">
                      {allTestimonials.map((_, index) => (
                        <div
                          key={index}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            index === currentIndex ? 'bg-blue-600' : 'bg-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={nextTestimonial}
                      className="rounded-full"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
            {t.viewAll}
          </Button>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-sm text-gray-600">
              {language === 'en' ? '5-Star Reviews' : 'Reseñas de 5 Estrellas'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">$50M+</div>
            <div className="text-sm text-gray-600">
              {language === 'en' ? 'Recovered for Clients' : 'Recuperado para Clientes'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">98%</div>
            <div className="text-sm text-gray-600">
              {language === 'en' ? 'Success Rate' : 'Tasa de Éxito'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">10+</div>
            <div className="text-sm text-gray-600">
              {language === 'en' ? 'Years Experience' : 'Años de Experiencia'}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}