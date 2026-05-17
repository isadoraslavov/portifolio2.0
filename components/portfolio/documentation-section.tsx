"use client"

import { FileText, FolderTree, Rocket, BookOpen } from "lucide-react"

const features = [
  {
    icon: FileText,
    title: "README Documentation",
    description: "Documentação clara e completa em cada repositório, explicando o propósito, instalação e uso do projeto.",
  },
  {
    icon: FolderTree,
    title: "Estrutura de Diretórios",
    description: "Organização lógica de pastas e arquivos seguindo convenções da indústria e boas práticas.",
  },
  {
    icon: BookOpen,
    title: "Organização dos Projetos",
    description: "Código limpo e bem comentado, facilitando a manutenção e colaboração futura.",
  },
  {
    icon: Rocket,
    title: "Publicação e Deploy",
    description: "Projetos configurados para deploy em plataformas como Vercel e GitHub Pages.",
  },
]

export function DocumentationSection() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-accent mb-4 tracking-wider uppercase">
            Documentação
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Organização e Boas Práticas
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Valorizo a documentação clara e a organização profissional em todos os meus projetos, facilitando a compreensão e manutenção do código.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group bg-card rounded-2xl p-8 border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start gap-5">
                <div className="p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Code Example */}
        <div className="mt-12 bg-foreground rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-muted-foreground/20">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <span className="text-sm text-muted-foreground ml-2">README.md</span>
          </div>
          <div className="p-6 font-mono text-sm">
            <div className="text-green-400"># Planner App</div>
            <div className="text-muted-foreground mt-4">Uma aplicação completa de planejamento pessoal.</div>
            <div className="text-green-400 mt-6">## Tecnologias</div>
            <div className="text-muted-foreground mt-2">- Next.js 15</div>
            <div className="text-muted-foreground">- Tailwind CSS</div>
            <div className="text-muted-foreground">- TypeScript</div>
            <div className="text-green-400 mt-6">## Instalação</div>
            <div className="text-accent mt-2">$ npm install</div>
            <div className="text-accent">$ npm run dev</div>
          </div>
        </div>
      </div>
    </section>
  )
}
