"use client"

import { 
  Code2, 
  Palette, 
  Server, 
  GitBranch,
  FileCode,
  Blocks,
  Layers,
  Sparkles,
  Database,
  Globe,
  Terminal
} from "lucide-react"

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", icon: Code2 },
      { name: "Next.js", icon: Blocks },
      { name: "JavaScript", icon: FileCode },
      { name: "TypeScript", icon: Terminal },
      { name: "HTML", icon: FileCode },
      { name: "CSS", icon: Palette },
      { name: "Tailwind CSS", icon: Sparkles },
    ],
  },
  {
    category: "Backend & Ferramentas",
    items: [
      { name: "Backend", icon: Server },
      { name: "APIs", icon: Globe },
      { name: "Banco de Dados", icon: Database },
      { name: "Git & GitHub", icon: GitBranch },
      { name: "UI/UX", icon: Layers },
    ],
  },
]

export function SkillsSection() {
  return (
    <section id="habilidades" className="py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-accent mb-4 tracking-wider uppercase">
            Habilidades
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Tecnologias que utilizo
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ferramentas e tecnologias que fazem parte do meu dia a dia no desenvolvimento de aplicações web modernas.
          </p>
        </div>

        <div className="space-y-12">
          {skills.map((category) => (
            <div key={category.category}>
              <h3 className="text-lg font-semibold text-foreground mb-6 text-center md:text-left">
                {category.category}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group relative bg-card rounded-xl p-6 border border-border shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="p-3 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                        <skill.icon className="h-6 w-6 text-primary group-hover:text-accent transition-colors" />
                      </div>
                      <span className="text-sm font-medium text-foreground text-center">
                        {skill.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
