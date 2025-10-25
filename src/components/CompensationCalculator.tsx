'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Calculator, DollarSign, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react'

interface CompensationCalculatorProps {
  language: 'en' | 'es'
}

interface CalculatorData {
  accidentType: string
  medicalBills: string
  lostWages: string
  painLevel: string
  propertyDamage: string
  futureExpenses: string
  disability: string
}

export default function CompensationCalculator({ language }: CompensationCalculatorProps) {
  const [formData, setFormData] = useState<CalculatorData>({
    accidentType: '',
    medicalBills: '',
    lostWages: '',
    painLevel: '',
    propertyDamage: '',
    futureExpenses: '',
    disability: ''
  })
  const [showResult, setShowResult] = useState(false)
  const [calculationResult, setCalculationResult] = useState({
    min: 0,
    max: 0,
    breakdown: {} as any
  })

  const translations = {
    en: {
      title: "Compensation Calculator",
      description: "Get an estimate of your potential compensation",
      disclaimer: "This calculator provides estimates only. Actual compensation varies based on case specifics.",
      accidentType: "Type of Accident",
      medicalBills: "Medical Bills ($)",
      lostWages: "Lost Wages ($)",
      painLevel: "Pain & Suffering Level",
      propertyDamage: "Property Damage ($)",
      futureExpenses: "Future Medical Expenses ($)",
      disability: "Permanent Disability?",
      calculate: "Calculate Compensation",
      calculating: "Calculating...",
      results: "Estimated Compensation Range",
      breakdown: "Compensation Breakdown",
      medicalExpenses: "Medical Expenses",
      lostIncome: "Lost Income",
      painSuffering: "Pain & Suffering",
      propertyLoss: "Property Loss",
      futureCosts: "Future Costs",
      disabilityDamages: "Disability Damages",
      total: "Total Estimated Range",
      none: "None",
      mild: "Mild",
      moderate: "Moderate",
      severe: "Severe",
      catastrophic: "Catastrophic",
      yes: "Yes",
      no: "No",
      accidentTypes: {
        'car-accident': "Car Accident",
        'motorcycle-accident': "Motorcycle Accident",
        'truck-accident': "Truck Accident",
        'pedestrian-accident': "Pedestrian Accident",
        'slip-fall': "Slip & Fall",
        'other': "Other"
      },
      nextSteps: "Next Steps",
      consultation: "Schedule Free Consultation",
      consultationDesc: "Discuss your case with an experienced attorney"
    },
    es: {
      title: "Calculadora de Compensación",
      description: "Obtén una estimación de tu compensación potencial",
      disclaimer: "Esta calculadora proporciona estimados solo. La compensación real varía según los detalles del caso.",
      accidentType: "Tipo de Accidente",
      medicalBills: "Facturas Médicas ($)",
      lostWages: "Salarios Perdidos ($)",
      painLevel: "Nivel de Dolor y Sufrimiento",
      propertyDamage: "Daño a la Propiedad ($)",
      futureExpenses: "Gastos Médicos Futuros ($)",
      disability: "Discapacidad Permanente?",
      calculate: "Calcular Compensación",
      calculating: "Calculando...",
      results: "Rango de Compensación Estimada",
      breakdown: "Desglose de Compensación",
      medicalExpenses: "Gastos Médicos",
      lostIncome: "Ingresos Perdidos",
      painSuffering: "Dolor y Sufrimiento",
      propertyLoss: "Pérdida de Propiedad",
      futureCosts: "Costos Futuros",
      disabilityDamages: "Daños por Discapacidad",
      total: "Rango Total Estimado",
      none: "Ninguno",
      mild: "Leve",
      moderate: "Moderado",
      severe: "Severo",
      catastrophic: "Catastrófico",
      yes: "Sí",
      no: "No",
      accidentTypes: {
        'car-accident': "Accidente de Auto",
        'motorcycle-accident': "Accidente de Motocicleta",
        'truck-accident': "Accidente de Camión",
        'pedestrian-accident': "Accidente de Peatón",
        'slip-fall': "Resbalón y Caída",
        'other': "Otro"
      },
      nextSteps: "Próximos Pasos",
      consultation: "Agendar Consulta Gratuita",
      consultationDesc: "Discute tu caso con un abogado experimentado"
    }
  }

  const t = translations[language]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const calculateCompensation = () => {
    const medical = parseFloat(formData.medicalBills) || 0
    const wages = parseFloat(formData.lostWages) || 0
    const property = parseFloat(formData.propertyDamage) || 0
    const future = parseFloat(formData.futureExpenses) || 0
    
    // Pain and suffering multipliers
    const painMultipliers = {
      [t.none]: 0.5,
      [t.mild]: 1,
      [t.moderate]: 2,
      [t.severe]: 3,
      [t.catastrophic]: 5
    }
    
    const painMultiplier = painMultipliers[formData.painLevel as keyof typeof painMultipliers] || 1
    const painSuffering = (medical + future) * painMultiplier
    
    // Disability damages
    const disabilityDamages = formData.disability === t.yes ? (medical + future) * 2 : 0
    
    // Accident type multipliers
    const accidentMultipliers: { [key: string]: number } = {
      'car-accident': 1,
      'motorcycle-accident': 1.2,
      'truck-accident': 1.5,
      'pedestrian-accident': 1.3,
      'slip-fall': 0.8,
      'other': 1
    }
    
    const accidentMultiplier = accidentMultipliers[formData.accidentType] || 1
    
    // Calculate totals
    const baseTotal = (medical + wages + property + future + painSuffering + disabilityDamages) * accidentMultiplier
    
    // Create range (±30%)
    const min = Math.round(baseTotal * 0.7)
    const max = Math.round(baseTotal * 1.3)
    
    setCalculationResult({
      min,
      max,
      breakdown: {
        [t.medicalExpenses]: medical,
        [t.lostIncome]: wages,
        [t.painSuffering]: painSuffering,
        [t.propertyLoss]: property,
        [t.futureCosts]: future,
        [t.disabilityDamages]: disabilityDamages
      }
    })
    
    setShowResult(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    calculateCompensation()
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-blue-600" />
          {t.title}
        </CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-yellow-800">{t.disclaimer}</p>
          </div>
        </div>

        {!showResult ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">{t.accidentType}</label>
                <select
                  name="accidentType"
                  value={formData.accidentType}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">{t.accidentType}</option>
                  {Object.entries(t.accidentTypes).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t.painLevel}</label>
                <select
                  name="painLevel"
                  value={formData.painLevel}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">{t.painLevel}</option>
                  <option value={t.none}>{t.none}</option>
                  <option value={t.mild}>{t.mild}</option>
                  <option value={t.moderate}>{t.moderate}</option>
                  <option value={t.severe}>{t.severe}</option>
                  <option value={t.catastrophic}>{t.catastrophic}</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t.medicalBills}</label>
                <input
                  name="medicalBills"
                  type="number"
                  value={formData.medicalBills}
                  onChange={handleInputChange}
                  required
                  placeholder="0"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t.lostWages}</label>
                <input
                  name="lostWages"
                  type="number"
                  value={formData.lostWages}
                  onChange={handleInputChange}
                  placeholder="0"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t.propertyDamage}</label>
                <input
                  name="propertyDamage"
                  type="number"
                  value={formData.propertyDamage}
                  onChange={handleInputChange}
                  placeholder="0"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t.futureExpenses}</label>
                <input
                  name="futureExpenses"
                  type="number"
                  value={formData.futureExpenses}
                  onChange={handleInputChange}
                  placeholder="0"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t.disability}</label>
                <select
                  name="disability"
                  value={formData.disability}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">{t.disability}</option>
                  <option value={t.no}>{t.no}</option>
                  <option value={t.yes}>{t.yes}</option>
                </select>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700"
              size="lg"
            >
              <Calculator className="w-5 h-5 mr-2" />
              {t.calculate}
            </Button>
          </form>
        ) : (
          <div className="space-y-6">
            {/* Results Summary */}
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <TrendingUp className="w-5 h-5" />
                  {t.results}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-700 mb-2">
                    {formatCurrency(calculationResult.min)} - {formatCurrency(calculationResult.max)}
                  </div>
                  <p className="text-green-600">{t.total}</p>
                </div>
              </CardContent>
            </Card>

            {/* Breakdown */}
            <div>
              <h3 className="text-lg font-semibold mb-4">{t.breakdown}</h3>
              <div className="space-y-3">
                {Object.entries(calculationResult.breakdown).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">{key}</span>
                    <span className="font-semibold">{formatCurrency(value as number)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Steps */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  {t.nextSteps}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{t.consultationDesc}</p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  {t.consultation}
                </Button>
              </CardContent>
            </Card>

            <Button 
              variant="outline" 
              onClick={() => setShowResult(false)}
              className="w-full"
            >
              {language === 'en' ? 'Calculate Again' : 'Calcular de Nuevo'}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}