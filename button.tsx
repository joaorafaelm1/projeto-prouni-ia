"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Percent, TrendingUp, AlertCircle, Info } from "lucide-react"

interface PredictionResultProps {
  result: {
    tipoBolsa: "integral" | "parcial"
    confianca: number
    fatoresInfluentes: string[]
    informacoesAdicionais: string[]
  } | null
}

export function PredictionResult({ result }: PredictionResultProps) {
  if (!result) {
    return (
      <Card className="border-border shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-foreground">Resultado da Previsão</CardTitle>
          <CardDescription className="text-muted-foreground">
            Preencha o formulário para ver o resultado
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex min-h-[200px] flex-col items-center justify-center text-muted-foreground">
            <AlertCircle className="mb-4 h-12 w-12" />
            <p className="text-center">Aguardando dados do candidato...</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const confiancaPercent = Math.round(result.confianca * 100)
  const isIntegral = result.tipoBolsa === "integral"

  return (
    <Card className="border-border shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl text-foreground">Resultado da Previsão</CardTitle>
        <CardDescription className="text-muted-foreground">
          Análise baseada em Machine Learning - Dados ProUni 2017
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className={`flex items-center gap-4 rounded-lg p-4 ${
          isIntegral 
            ? "bg-accent/10 border border-accent/30" 
            : "bg-primary/10 border border-primary/30"
        }`}>
          {isIntegral ? (
            <Award className="h-12 w-12 text-accent" />
          ) : (
            <Percent className="h-12 w-12 text-primary" />
          )}
          <div>
            <h3 className={`text-xl font-bold ${isIntegral ? "text-accent" : "text-primary"}`}>
              {isIntegral ? "Bolsa Integral" : "Bolsa Parcial"}
            </h3>
            <p className="text-muted-foreground">
              {isIntegral ? "100% de desconto na mensalidade" : "50% de desconto na mensalidade"}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Confiança da Previsão</span>
            <span className="font-medium text-foreground">{confiancaPercent}%</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isIntegral ? "bg-accent" : "bg-primary"
              }`}
              style={{ width: `${confiancaPercent}%` }}
            />
          </div>
        </div>

        {result.fatoresInfluentes.length > 0 && (
          <div className="space-y-2">
            <h4 className="flex items-center gap-2 font-semibold text-foreground">
              <TrendingUp className="h-4 w-4 text-primary" />
              Fatores Influentes na Previsão
            </h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {result.fatoresInfluentes.map((fator, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${isIntegral ? "bg-accent" : "bg-primary"}`} />
                  {fator}
                </li>
              ))}
            </ul>
          </div>
        )}

        {result.informacoesAdicionais.length > 0 && (
          <div className="rounded-lg bg-secondary p-4">
            <h4 className="mb-2 flex items-center gap-2 font-semibold text-secondary-foreground">
              <Info className="h-4 w-4" />
              Informações Adicionais
            </h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {result.informacoesAdicionais.map((info, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="font-medium text-primary">{index + 1}.</span>
                  {info}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
          <strong>Nota:</strong> Esta previsão é baseada em padrões identificados nos dados do ProUni 2017 
          e serve apenas como referência. O resultado real depende de diversos fatores e do processo 
          seletivo oficial do MEC.
        </div>
      </CardContent>
    </Card>
  )
}
