'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Calendar, Clock, User, ArrowRight, BookOpen } from 'lucide-react'

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  language: string
  published: boolean
  featured: boolean
  createdAt: string
}

interface BlogSectionProps {
  language: 'en' | 'es'
}

export default function BlogSection({ language }: BlogSectionProps) {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  const translations = {
    en: {
      title: "Legal News & Insights",
      description: "Stay informed with the latest legal updates and personal injury tips",
      readMore: "Read More",
      publishedOn: "Published on",
      by: "By",
      categories: {
        'car-accidents': "Car Accidents",
        'legal-tips': "Legal Tips",
        'case-updates': "Case Updates",
        'firm-news': "Firm News"
      },
      samplePosts: [
        {
          title: "What to Do After a Car Accident in California",
          excerpt: "A step-by-step guide on how to protect your rights and maximize your compensation after a car accident.",
          category: "car-accidents",
          content: "Being involved in a car accident can be overwhelming..."
        },
        {
          title: "Understanding Comparative Negligence in California",
          excerpt: "Learn how California's comparative negligence laws can affect your personal injury claim.",
          category: "legal-tips",
          content: "California follows a pure comparative negligence system..."
        },
        {
          title: "Common Mistakes to Avoid After a Personal Injury",
          excerpt: "Discover the critical mistakes that could jeopardize your personal injury case and how to avoid them.",
          category: "legal-tips",
          content: "After suffering a personal injury, the decisions you make..."
        },
        {
          title: "Bayona Law Secures $2.5M Settlement for Client",
          excerpt: "Our firm successfully negotiates a significant settlement for a client injured in a commercial truck accident.",
          category: "case-updates",
          content: "In a recent case, our team secured a $2.5 million settlement..."
        }
      ]
    },
    es: {
      title: "Noticias Legales e Perspectivas",
      description: "Mantente informado con las últimas actualizaciones legales y consejos sobre lesiones personales",
      readMore: "Leer Más",
      publishedOn: "Publicado el",
      by: "Por",
      categories: {
        'car-accidents': "Accidentes de Auto",
        'legal-tips': "Consejos Legales",
        'case-updates': "Actualizaciones de Casos",
        'firm-news': "Noticias de la Firma"
      },
      samplePosts: [
        {
          title: "Qué Hacer Después de un Accidente de Auto en California",
          excerpt: "Una guía paso a paso sobre cómo proteger tus derechos y maximizar tu compensación después de un accidente de auto.",
          category: "car-accidents",
          content: "Estar involucrado en un accidente de auto puede ser abrumador..."
        },
        {
          title: "Entendiendo la Negligencia Comparativa en California",
          excerpt: "Aprende cómo las leyes de negligencia comparativa de California pueden afectar tu reclamo de lesión personal.",
          category: "legal-tips",
          content: "California sigue un sistema de negligencia comparativa pura..."
        },
        {
          title: "Errores Comunes a Evitar Después de una Lesión Personal",
          excerpt: "Descubre los errores críticos que podrían poner en peligro tu caso de lesión personal y cómo evitarlos.",
          category: "legal-tips",
          content: "Después de sufrir una lesión personal, las decisiones que tomes..."
        },
        {
          title: "Bayona Law Consigue Acuerdo de $2.5M para Cliente",
          excerpt: "Nuestra firma negocia exitosamente un acuerdo significativo para un cliente lesionado en un accidente de camión comercial.",
          category: "case-updates",
          content: "En un caso reciente, nuestro equipo consiguió un acuerdo de $2.5 millones..."
        }
      ]
    }
  }

  const t = translations[language]

  useEffect(() => {
    // Simulate loading blog posts
    const loadPosts = async () => {
      setLoading(true)
      
      // In a real app, this would fetch from your API
      // For now, we'll use sample data
      const samplePosts: BlogPost[] = t.samplePosts.map((post, index) => ({
        id: `post-${index}`,
        title: post.title,
        slug: post.title.toLowerCase().replace(/\s+/g, '-'),
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        language,
        published: true,
        featured: index === 0,
        createdAt: new Date(Date.now() - index * 24 * 60 * 60 * 1000).toISOString()
      }))
      
      setPosts(samplePosts)
      setLoading(false)
    }

    loadPosts()
  }, [language])

  if (loading) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.title}</h2>
            <p className="text-xl text-gray-600">{t.description}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                    <div className="h-3 bg-gray-200 rounded w-4/6"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const featuredPost = posts.find(post => post.featured)
  const regularPosts = posts.filter(post => !post.featured)

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.title}</h2>
          <p className="text-xl text-gray-600">{t.description}</p>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <Card className="mb-12 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                  {t.categories[featuredPost.category as keyof typeof t.categories]}
                </span>
                <span className="text-sm text-gray-500 flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  {language === 'en' ? 'Featured' : 'Destacado'}
                </span>
              </div>
              <CardTitle className="text-2xl md:text-3xl">{featuredPost.title}</CardTitle>
              <CardDescription className="text-lg">{featuredPost.excerpt}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(featuredPost.createdAt).toLocaleDateString(language === 'en' ? 'en-US' : 'es-ES')}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {t.by} Bayona Law
                  </span>
                </div>
                <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                  {t.readMore}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Regular Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post) => (
            <Card key={post.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                    {t.categories[post.category as keyof typeof t.categories]}
                  </span>
                </div>
                <CardTitle className="text-lg">{post.title}</CardTitle>
                <CardDescription>{post.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    {new Date(post.createdAt).toLocaleDateString(language === 'en' ? 'en-US' : 'es-ES', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </div>
                  <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 p-0">
                    {t.readMore}
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            {language === 'en' ? 'View All Articles' : 'Ver Todos los Artículos'}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}