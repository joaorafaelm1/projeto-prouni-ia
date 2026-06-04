"use client"

import { GraduationCap } from "lucide-react"

export function Header() {
  return (
    <header className="border-b border-border bg-card shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <GraduationCap className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">ProUni ML 2017</h1>
            <p className="text-sm text-muted-foreground">Previsão do Tipo de Bolsa</p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 md:flex">
          <a href="#formulario" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Formulário
          </a>
          <a href="#estatisticas" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Estatísticas
          </a>
          <a href="#sobre" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Sobre
          </a>
        </nav>
      </div>
    </header>
  )
}
