"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Loader2, Send } from "lucide-react"

export interface FormData {
  modalidadeEnsino: string
  nomeCurso: string
  turno: string
  sexo: string
  raca: string
  deficienteFisico: string
  regiao: string
  uf: string
}

interface PredictionFormProps {
  onSubmit: (data: FormData) => void
  isLoading: boolean
}

const modalidades = [
  "Presencial",
  "Educação a Distância"
]

const cursos = [
  "Administração",
  "Direito",
  "Enfermagem",
  "Engenharia Civil",
  "Engenharia de Produção",
  "Pedagogia",
  "Ciências Contábeis",
  "Psicologia",
  "Educação Física",
  "Fisioterapia",
  "Nutrição",
  "Medicina",
  "Odontologia",
  "Farmácia",
  "Sistemas de Informação",
  "Ciência da Computação",
  "Arquitetura e Urbanismo",
  "Serviço Social",
  "Letras",
  "Biomedicina"
]

const turnos = [
  "Matutino",
  "Vespertino",
  "Noturno",
  "Integral"
]

const sexos = [
  { value: "F", label: "Feminino" },
  { value: "M", label: "Masculino" }
]

const racas = [
  "Branca",
  "Preta",
  "Parda",
  "Amarela",
  "Indígena",
  "Não informado"
]

const regioes = [
  { value: "NORTE", label: "Norte" },
  { value: "NORDESTE", label: "Nordeste" },
  { value: "CENTRO-OESTE", label: "Centro-Oeste" },
  { value: "SUDESTE", label: "Sudeste" },
  { value: "SUL", label: "Sul" }
]

const ufsPorRegiao: Record<string, string[]> = {
  "NORTE": ["AC", "AP", "AM", "PA", "RO", "RR", "TO"],
  "NORDESTE": ["AL", "BA", "CE", "MA", "PB", "PE", "PI", "RN", "SE"],
  "CENTRO-OESTE": ["DF", "GO", "MT", "MS"],
  "SUDESTE": ["ES", "MG", "RJ", "SP"],
  "SUL": ["PR", "RS", "SC"]
}

export function PredictionForm({ onSubmit, isLoading }: PredictionFormProps) {
  const [formData, setFormData] = useState<FormData>({
    modalidadeEnsino: "",
    nomeCurso: "",
    turno: "",
    sexo: "",
    raca: "",
    deficienteFisico: "",
    regiao: "",
    uf: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleChange = (field: keyof FormData, value: string) => {
    if (field === "regiao") {
      setFormData(prev => ({ ...prev, [field]: value, uf: "" }))
    } else {
      setFormData(prev => ({ ...prev, [field]: value }))
    }
  }

  const ufsDisponiveis = formData.regiao ? ufsPorRegiao[formData.regiao] || [] : []

  return (
    <Card className="border-border shadow-lg" id="formulario">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl text-foreground">Dados do Candidato</CardTitle>
        <CardDescription className="text-muted-foreground">
          Preencha as informações abaixo para prever o tipo de bolsa ProUni 2017
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="modalidadeEnsino" className="text-foreground">Modalidade de Ensino</Label>
              <Select value={formData.modalidadeEnsino} onValueChange={(value) => handleChange("modalidadeEnsino", value)}>
                <SelectTrigger className="bg-card">
                  <SelectValue placeholder="Selecione a modalidade" />
                </SelectTrigger>
                <SelectContent>
                  {modalidades.map((modalidade) => (
                    <SelectItem key={modalidade} value={modalidade}>
                      {modalidade}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="nomeCurso" className="text-foreground">Nome do Curso</Label>
              <Select value={formData.nomeCurso} onValueChange={(value) => handleChange("nomeCurso", value)}>
                <SelectTrigger className="bg-card">
                  <SelectValue placeholder="Selecione o curso" />
                </SelectTrigger>
                <SelectContent>
                  {cursos.map((curso) => (
                    <SelectItem key={curso} value={curso}>
                      {curso}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="turno" className="text-foreground">Turno</Label>
              <Select value={formData.turno} onValueChange={(value) => handleChange("turno", value)}>
                <SelectTrigger className="bg-card">
                  <SelectValue placeholder="Selecione o turno" />
                </SelectTrigger>
                <SelectContent>
                  {turnos.map((turno) => (
                    <SelectItem key={turno} value={turno}>
                      {turno}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sexo" className="text-foreground">Sexo</Label>
              <Select value={formData.sexo} onValueChange={(value) => handleChange("sexo", value)}>
                <SelectTrigger className="bg-card">
                  <SelectValue placeholder="Selecione o sexo" />
                </SelectTrigger>
                <SelectContent>
                  {sexos.map((sexo) => (
                    <SelectItem key={sexo.value} value={sexo.value}>
                      {sexo.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="raca" className="text-foreground">Raça</Label>
              <Select value={formData.raca} onValueChange={(value) => handleChange("raca", value)}>
                <SelectTrigger className="bg-card">
                  <SelectValue placeholder="Selecione a raça" />
                </SelectTrigger>
                <SelectContent>
                  {racas.map((raca) => (
                    <SelectItem key={raca} value={raca}>
                      {raca}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="deficienteFisico" className="text-foreground">Beneficiário Deficiente Físico</Label>
              <Select value={formData.deficienteFisico} onValueChange={(value) => handleChange("deficienteFisico", value)}>
                <SelectTrigger className="bg-card">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sim">Sim</SelectItem>
                  <SelectItem value="Não">Não</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="regiao" className="text-foreground">Região</Label>
              <Select value={formData.regiao} onValueChange={(value) => handleChange("regiao", value)}>
                <SelectTrigger className="bg-card">
                  <SelectValue placeholder="Selecione a região" />
                </SelectTrigger>
                <SelectContent>
                  {regioes.map((regiao) => (
                    <SelectItem key={regiao.value} value={regiao.value}>
                      {regiao.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="uf" className="text-foreground">UF</Label>
              <Select 
                value={formData.uf} 
                onValueChange={(value) => handleChange("uf", value)}
                disabled={!formData.regiao}
              >
                <SelectTrigger className="bg-card">
                  <SelectValue placeholder={formData.regiao ? "Selecione a UF" : "Selecione a região primeiro"} />
                </SelectTrigger>
                <SelectContent>
                  {ufsDisponiveis.map((uf) => (
                    <SelectItem key={uf} value={uf}>
                      {uf}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processando...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Prever Tipo de Bolsa
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
