"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { PredictionForm, FormData } from "@/components/prediction-form"
import { PredictionResult } from "@/components/prediction-result"
import { StatisticsSection } from "@/components/statistics-section"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"

interface PredictionData {
  tipoBolsa: "integral" | "parcial"
  confianca: number
  fatoresInfluentes: string[]
  informacoesAdicionais: string[]
}

function simulatePrediction(formData: FormData): PredictionData {
  const fatoresInfluentes: string[] = []
  const informacoesAdicionais: string[] = []

  let scoreIntegral = 50

  // Análise da Modalidade de Ensino
  if (formData.modalidadeEnsino === "Educação a Distância") {
    scoreIntegral += 5
    fatoresInfluentes.push("Cursos EaD tendem a ter maior proporção de bolsas integrais")
  } else {
    fatoresInfluentes.push("Modalidade presencial selecionada")
  }

  // Análise do Curso
  const cursosComMaisBolsasIntegrais = ["Pedagogia", "Serviço Social", "Letras", "Educação Física"]
  const cursosComMaisBolsasParciais = ["Medicina", "Odontologia", "Direito", "Arquitetura e Urbanismo"]
  
  if (cursosComMaisBolsasIntegrais.includes(formData.nomeCurso)) {
    scoreIntegral += 15
    fatoresInfluentes.push(`O curso ${formData.nomeCurso} apresenta maior incidência de bolsas integrais`)
  } else if (cursosComMaisBolsasParciais.includes(formData.nomeCurso)) {
    scoreIntegral -= 15
    fatoresInfluentes.push(`O curso ${formData.nomeCurso} apresenta maior incidência de bolsas parciais`)
  }

  // Análise do Turno
  if (formData.turno === "Noturno") {
    scoreIntegral += 10
    fatoresInfluentes.push("Turno noturno tem maior proporção de bolsas integrais")
  } else if (formData.turno === "Integral") {
    scoreIntegral -= 10
    fatoresInfluentes.push("Turno integral apresenta maior incidência de bolsas parciais")
  }

  // Análise do Sexo
  if (formData.sexo === "F") {
    scoreIntegral += 5
    informacoesAdicionais.push("Mulheres representam a maioria dos bolsistas ProUni 2017")
  }

  // Análise da Raça
  const racasComMaisIntegrais = ["Preta", "Parda", "Indígena"]
  if (racasComMaisIntegrais.includes(formData.raca)) {
    scoreIntegral += 10
    fatoresInfluentes.push(`Beneficiários ${formData.raca.toLowerCase()}s têm maior proporção de bolsas integrais`)
  }

  // Análise de Deficiência Física
  if (formData.deficienteFisico === "Sim") {
    scoreIntegral += 15
    fatoresInfluentes.push("Pessoas com deficiência têm prioridade para bolsas integrais")
  }

  // Análise da Região
  const regioesComMaisIntegrais = ["NORTE", "NORDESTE"]
  const regioesComMaisParciais = ["SUDESTE", "SUL"]
  
  if (regioesComMaisIntegrais.includes(formData.regiao)) {
    scoreIntegral += 10
    fatoresInfluentes.push(`Região ${formData.regiao.charAt(0) + formData.regiao.slice(1).toLowerCase()} apresenta maior proporção de bolsas integrais`)
  } else if (regioesComMaisParciais.includes(formData.regiao)) {
    scoreIntegral -= 10
    fatoresInfluentes.push(`Região ${formData.regiao.charAt(0) + formData.regiao.slice(1).toLowerCase()} apresenta maior proporção de bolsas parciais`)
  }

  // Adiciona variabilidade para simular comportamento do modelo
  const randomFactor = (Math.random() * 10) - 5
  scoreIntegral = Math.max(10, Math.min(90, scoreIntegral + randomFactor))

  const confianca = Math.abs(scoreIntegral - 50) / 50 * 0.4 + 0.6
  const tipoBolsa: "integral" | "parcial" = scoreIntegral >= 50 ? "integral" : "parcial"

  // Informações adicionais baseadas na previsão
  if (tipoBolsa === "integral") {
    informacoesAdicionais.push("Bolsa integral cobre 100% da mensalidade do curso")
    informacoesAdicionais.push("Exige renda familiar bruta mensal de até 1,5 salário mínimo por pessoa")
  } else {
    informacoesAdicionais.push("Bolsa parcial cobre 50% da mensalidade do curso")
    informacoesAdicionais.push("Exige renda familiar bruta mensal de até 3 salários mínimos por pessoa")
  }

  return {
    tipoBolsa,
    confianca,
    fatoresInfluentes,
    informacoesAdicionais
  }
}

export default function Page() {
  const [result, setResult] = useState<PredictionData | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (formData: FormData) => {
    setIsLoading(true)
    
    // Simula tempo de processamento do modelo ML
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const prediction = simulatePrediction(formData)
    setResult(prediction)
    setIsLoading(false)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/5 to-background py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Previsão do Tipo de Bolsa ProUni 2017
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
              Utilize nosso sistema de Machine Learning para prever se um candidato 
              receberá bolsa integral ou parcial com base nos dados do ProUni 2017.
            </p>
          </div>
        </section>

        {/* Prediction Section */}
        <section className="py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <PredictionForm onSubmit={handleSubmit} isLoading={isLoading} />
              <PredictionResult result={result} />
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="bg-card py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <StatisticsSection />
          </div>
        </section>

        {/* About Section */}
        <section className="py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AboutSection />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
