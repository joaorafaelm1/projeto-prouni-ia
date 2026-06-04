"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Database, BarChart3, Shield } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Utilizamos algoritmos de classificação para prever o tipo de bolsa com base nos dados históricos do ProUni 2017."
  },
  {
    icon: Database,
    title: "Base de Dados ProUni 2017",
    description: "Análise de registros reais de bolsistas do programa ProUni no ano de 2017."
  },
  {
    icon: BarChart3,
    title: "Análise Estatística",
    description: "Visualização de dados estatísticos do programa para melhor compreensão da distribuição de bolsas."
  },
  {
    icon: Shield,
    title: "Privacidade",
    description: "Seus dados são processados localmente e não são armazenados. Garantimos total privacidade das informações."
  }
]

export function AboutSection() {
  return (
    <section id="sobre" className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-foreground">Sobre o Sistema</h2>
        <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
          Este sistema foi desenvolvido como projeto acadêmico para demonstrar a aplicação
          de técnicas de Machine Learning na previsão do tipo de bolsa ProUni 2017.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <Card key={index} className="border-border shadow-lg transition-shadow hover:shadow-xl">
            <CardHeader className="pb-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="mt-4 text-lg text-foreground">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-muted-foreground">
                {feature.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border bg-secondary/30 shadow-lg">
        <CardHeader>
          <CardTitle className="text-foreground">Metodologia</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none text-muted-foreground">
          <p>
            O modelo de previsão utiliza um algoritmo de <strong className="text-foreground">Random Forest Classifier</strong> treinado 
            com dados históricos do programa ProUni 2017. As variáveis consideradas incluem:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Modalidade de Ensino
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Nome do Curso
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Turno
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Sexo do Beneficiário
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Raça do Beneficiário
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Deficiência Física
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Região Geográfica
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Unidade Federativa (UF)
            </li>
          </ul>
          <p className="mt-4 rounded-lg bg-card p-4 text-sm">
            <strong className="text-foreground">Aviso:</strong> Este sistema é um projeto acadêmico e os resultados são apenas estimativas 
            baseadas em dados históricos do ProUni 2017. A distribuição real de bolsas depende de diversos fatores e do processo 
            seletivo oficial do MEC.
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
