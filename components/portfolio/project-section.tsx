"use client"

import { 
  CheckCircle2, 
  Monitor, 
  Database, 
  Mail, 
  Lock, 
  LayoutGrid,
  Smartphone,
  Users
} from "lucide-react"

const features = [
  { name: "Sistema de login e autenticação", icon: Lock },
  { name: "Envio automático de emails", icon: Mail },
  { name: "Integração backend", icon: Database },
  { name: "Interface moderna e responsiva", icon: Smartphone },
  { name: "Organização de tarefas e planejamento", icon: LayoutGrid },
  { name: "Integração com banco de dados", icon: Database },
  { name: "Foco em experiência do usuário", icon: Users },
  { name: "Desenvolvimento full stack", icon: Monitor },
]

export function ProjectSection() {
  return (
    <section id="projetos" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-accent mb-4 tracking-wider uppercase">
            Projeto em Destaque
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Planner Web Application
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Uma plataforma completa de produtividade e organização pessoal, desenvolvida com foco em experiência do usuário e funcionalidades robustas.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Project Mockup */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
            <div className="relative bg-card rounded-2xl border border-border shadow-2xl overflow-hidden">
              {/* Browser mockup header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-background rounded-md px-3 py-1.5 text-xs text-muted-foreground text-center">
                    planner.isadoraslavov.dev
                  </div>
                </div>
              </div>
              {/* App Preview */}
              <div className="p-6 bg-gradient-to-br from-primary/5 to-accent/5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-foreground">Meu Planner</h4>
                    <div className="flex gap-2">
                      <div className="w-8 h-8 rounded-lg bg-primary/20" />
                      <div className="w-8 h-8 rounded-lg bg-accent/20" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-card rounded-lg p-4 border border-border">
                      <div className="text-2xl font-bold text-primary">12</div>
                      <div className="text-xs text-muted-foreground">Tarefas</div>
                    </div>
                    <div className="bg-card rounded-lg p-4 border border-border">
                      <div className="text-2xl font-bold text-accent">8</div>
                      <div className="text-xs text-muted-foreground">Concluídas</div>
                    </div>
                    <div className="bg-card rounded-lg p-4 border border-border">
                      <div className="text-2xl font-bold text-foreground">4</div>
                      <div className="text-xs text-muted-foreground">Pendentes</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {["Reunião de projeto", "Estudar React", "Revisar código"].map((task, i) => (
                      <div key={task} className="flex items-center gap-3 bg-card rounded-lg p-3 border border-border">
                        <div className={`w-4 h-4 rounded-full border-2 ${i === 0 ? "bg-primary border-primary" : "border-border"}`} />
                        <span className={`text-sm ${i === 0 ? "line-through text-muted-foreground" : "text-foreground"}`}>
                          {task}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features List */}
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Funcionalidades do Projeto
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div
                  key={feature.name}
                  className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                    <feature.icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{feature.name}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/20">
              <div className="flex items-center gap-2 text-primary font-medium mb-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>Case Study Completo</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Este projeto representa uma aplicação full stack completa, demonstrando habilidades em frontend, backend, banco de dados e deploy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
