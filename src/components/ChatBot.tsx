'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { MessageCircle, X, Send, Bot, User, Phone, Calendar, Calculator } from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
  type?: 'text' | 'appointment' | 'calculator' | 'contact'
}

interface ChatBotProps {
  language: 'en' | 'es'
}

export default function ChatBot({ language }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const translations = {
    en: {
      title: "Legal Assistant",
      placeholder: "Ask me anything about your case...",
      greeting: "Hello! I'm Bayona Law's virtual assistant. How can I help you today?",
      options: {
        appointment: "Schedule a consultation",
        calculator: "Estimate compensation",
        contact: "Speak with an attorney",
        general: "General questions"
      },
      responses: {
        appointment: "I can help you schedule a free consultation. What's your preferred date and time?",
        calculator: "Let me help you estimate potential compensation. What type of accident were you involved in?",
        contact: "I can connect you with an attorney immediately. What's your phone number?",
        general: "I'm here to help with any questions about personal injury law, case evaluation, or our services."
      },
      quickActions: {
        carAccident: "Car accident case",
        motorcycle: "Motorcycle accident",
        truck: "Truck accident",
        pedestrian: "Pedestrian accident",
        slipFall: "Slip & fall case",
        other: "Other case type"
      }
    },
    es: {
      title: "Asistente Legal",
      placeholder: "Pregúntame algo sobre tu caso...",
      greeting: "¡Hola! Soy el asistente virtual de Bayona Law. ¿Cómo puedo ayudarte hoy?",
      options: {
        appointment: "Agendar una consulta",
        calculator: "Estimar compensación",
        contact: "Hablar con un abogado",
        general: "Preguntas generales"
      },
      responses: {
        appointment: "Puedo ayudarte a agendar una consulta gratuita. ¿Cuál es tu fecha y hora preferida?",
        calculator: "Permíteme ayudarte a estimar la compensación potencial. ¿Qué tipo de accidente tuviste?",
        contact: "Puedo conectarte con un abogado inmediatamente. ¿Cuál es tu número de teléfono?",
        general: "Estoy aquí para ayudar con cualquier pregunta sobre derecho de lesiones personales, evaluación de casos o nuestros servicios."
      },
      quickActions: {
        carAccident: "Caso de accidente de auto",
        motorcycle: "Accidente de motocicleta",
        truck: "Accidente de camión",
        pedestrian: "Accidente de peatón",
        slipFall: "Caso de resbalón y caída",
        other: "Otro tipo de caso"
      }
    }
  }

  const t = translations[language]

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addMessage(t.greeting, 'bot')
    }
  }, [isOpen])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const addMessage = (text: string, sender: 'user' | 'bot', type?: Message['type']) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
      type
    }
    setMessages(prev => [...prev, newMessage])
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage = inputValue
    addMessage(userMessage, 'user')
    setInputValue('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const response = generateBotResponse(userMessage)
      addMessage(response.text, 'bot', response.type)
      setIsTyping(false)
    }, 1500)
  }

  const generateBotResponse = (userInput: string): { text: string; type?: Message['type'] } => {
    const input = userInput.toLowerCase()
    
    if (input.includes('appointment') || input.includes('consulta') || input.includes('schedule') || input.includes('agendar')) {
      return {
        text: t.responses.appointment,
        type: 'appointment'
      }
    }
    
    if (input.includes('calculator') || input.includes('compensation') || input.includes('estimate') || input.includes('compensación') || input.includes('estimar')) {
      return {
        text: t.responses.calculator,
        type: 'calculator'
      }
    }
    
    if (input.includes('attorney') || input.includes('lawyer') || input.includes('abogado') || input.includes('contact') || input.includes('hablar')) {
      return {
        text: t.responses.contact,
        type: 'contact'
      }
    }
    
    if (input.includes('car') || input.includes('auto') || input.includes('accident')) {
      return {
        text: language === 'en' 
          ? "I understand you were in a car accident. Our firm specializes in car accident cases. We can help you get compensation for medical bills, lost wages, and pain & suffering. Would you like to schedule a free consultation?"
          : "Entiendo que tuviste un accidente de auto. Nuestra firma se especializa en casos de accidentes automovilísticos. Podemos ayudarte a obtener compensación por facturas médicas, salarios perdidos y dolor y sufrimiento. ¿Te gustaría agendar una consulta gratuita?"
      }
    }
    
    return {
      text: t.responses.general
    }
  }

  const handleQuickAction = (action: string) => {
    addMessage(action, 'user')
    setIsTyping(true)
    
    setTimeout(() => {
      const response = generateBotResponse(action)
      addMessage(response.text, 'bot', response.type)
      setIsTyping(false)
    }, 1000)
  }

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg"
          size="lg"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[90vw]">
      <Card className="shadow-2xl">
        <CardHeader className="bg-blue-600 text-white rounded-t-lg">
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              {t.title}
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-blue-700"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="h-96 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {message.sender === 'bot' && <Bot className="w-4 h-4 mt-0.5 flex-shrink-0" />}
                    {message.sender === 'user' && <User className="w-4 h-4 mt-0.5 flex-shrink-0" />}
                    <div>
                      <p className="text-sm">{message.text}</p>
                      {message.type && (
                        <div className="mt-2 space-y-1">
                          {message.type === 'appointment' && (
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                              <Calendar className="w-3 h-3 mr-1" />
                              {language === 'en' ? 'Book Now' : 'Reservar Ahora'}
                            </Button>
                          )}
                          {message.type === 'calculator' && (
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                              <Calculator className="w-3 h-3 mr-1" />
                              {language === 'en' ? 'Calculate' : 'Calcular'}
                            </Button>
                          )}
                          {message.type === 'contact' && (
                            <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                              <Phone className="w-3 h-3 mr-1" />
                              {language === 'en' ? 'Call Now' : 'Llamar Ahora'}
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-800 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Bot className="w-4 h-4" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          {/* Quick Actions */}
          <div className="p-4 border-t">
            <div className="grid grid-cols-2 gap-2 mb-3">
              {Object.values(t.quickActions).map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAction(action)}
                  className="text-xs"
                >
                  {action}
                </Button>
              ))}
            </div>
            
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t.placeholder}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              <Button onClick={handleSendMessage} size="sm">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}