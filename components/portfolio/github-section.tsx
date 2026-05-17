"use client"

import { 
  GitBranch, 
  GitCommit, 
  GitMerge, 
  Github,
  FolderGit2,
  ExternalLink
} from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: GitBranch,
    title: "Versionamento de Código",
    description: "Controle completo de versões utilizando Git para rastrear todas as mudanças no projeto.",
  },
  {
    icon: GitCommit,
    title: "Organização de Commits",
    description: "Commits semânticos e bem documentados para facilitar o histórico do projeto.",
  },
  {
    icon: FolderGit2,
    title: "Estruturação de Repositório",
    description: "Organização clara de diretórios e arquivos seguindo as melhores práticas.",
  },
  {
    icon: GitMerge,
    title: "Workflow Profissional",
    description: "Uso de branches para desenvolvimento organizado e deploy contínuo.",
  },
]

const repositories = [
  {
    name: "portfolio",
    description: "Meu portfólio pessoal desenvolvido com Next.js e Tailwind CSS",
    language: "TypeScript",
    stars: 0,
  },
  {
    name: "planner-app",
    description: "Aplicação de planejamento e organização de tarefas",
    language: "JavaScript",
    stars: 0,
  },
]

export function GithubSection() {
  return (
    <section id="github" className="py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-accent mb-4 tracking-wider uppercase">
            Repositório e Versionamento
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Organização no GitHub
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Utilizo Git e GitHub para versionamento de código, garantindo organização, histórico de mudanças e colaboração profissional em todos os projetos.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="p-3 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg w-fit mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* GitHub Profile Card */}
        <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 border border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="p-4 bg-foreground rounded-xl">
                <Github className="h-10 w-10 text-background" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">@isadoraslavov</h3>
                <p className="text-muted-foreground">github.com/isadoraslavov</p>
              </div>
            </div>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
            >
              <a
                href="https://github.com/isadoraslavov"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="mr-2 h-5 w-5" />
                Ver Perfil
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Repository Cards */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {repositories.map((repo) => (
              <div
                key={repo.name}
                className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FolderGit2 className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-foreground">{repo.name}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{repo.description}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-accent" />
                    <span className="text-xs text-muted-foreground">{repo.language}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
