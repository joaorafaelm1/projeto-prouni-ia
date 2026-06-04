"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts"

const dadosAprovacaoRegiao = [
  { regiao: "Norte", aprovados: 12500, total: 45000 },
  { regiao: "Nordeste", aprovados: 85000, total: 280000 },
  { regiao: "Centro-Oeste", aprovados: 18000, total: 55000 },
  { regiao: "Sudeste", aprovados: 125000, total: 380000 },
  { regiao: "Sul", aprovados: 45000, total: 120000 },
]

const dadosTipoBolsa = [
  { name: "Integral", value: 180000, color: "var(--chart-1)" },
  { name: "Parcial", value: 105500, color: "var(--chart-2)" },
]

const dadosHistorico = [
  { ano: "2019", bolsas: 245000 },
  { ano: "2020", bolsas: 220000 },
  { ano: "2021", bolsas: 198000 },
  { ano: "2022", bolsas: 256000 },
  { ano: "2023", bolsas: 285500 },
]

const dadosArea = [
  { area: "Saúde", bolsas: 78000 },
  { area: "Engenharias", bolsas: 52000 },
  { area: "Humanas", bolsas: 45000 },
  { area: "Exatas", bolsas: 38000 },
  { area: "Sociais", bolsas: 42000 },
  { area: "Outras", bolsas: 30500 },
]

export function StatisticsSection() {
  return (
    <section id="estatisticas" className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-foreground">Estatísticas do ProUni</h2>
        <p className="mt-2 text-muted-foreground">
          Dados históricos e análises do programa de bolsas
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle className="text-foreground">Aprovações por Região</CardTitle>
            <CardDescription className="text-muted-foreground">
              Distribuição de bolsas concedidas por região do Brasil
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dadosAprovacaoRegiao}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="regiao" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="aprovados" fill="var(--chart-1)" radius={[4, 4, 0, 0]} name="Aprovados" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle className="text-foreground">Tipo de Bolsa</CardTitle>
            <CardDescription className="text-muted-foreground">
              Distribuição entre bolsas integrais e parciais
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dadosTipoBolsa}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {dadosTipoBolsa.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle className="text-foreground">Evolução Histórica</CardTitle>
            <CardDescription className="text-muted-foreground">
              Número de bolsas concedidas por ano
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dadosHistorico}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="ano" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="bolsas"
                    stroke="var(--chart-1)"
                    strokeWidth={3}
                    dot={{ fill: "var(--chart-1)", strokeWidth: 2 }}
                    name="Bolsas Concedidas"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle className="text-foreground">Bolsas por Área</CardTitle>
            <CardDescription className="text-muted-foreground">
              Distribuição de bolsas por área de conhecimento
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dadosArea} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis dataKey="area" type="category" stroke="var(--muted-foreground)" fontSize={12} width={80} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="bolsas" fill="var(--chart-2)" radius={[0, 4, 4, 0]} name="Bolsas" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
