"use client"

import { Globe } from "lucide-react"

const languages = [
  { name: "Português", level: "Nativo", percentage: 100 },
  { name: "Inglês", level: "Fluente", percentage: 95 },
  { name: "Espanhol", level: "Fluente", percentage: 90 },
  { name: "Turco", level: "Intermediário", percentage: 45 },
]

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* About Text */}
          <div>
            <p className="text-sm font-medium text-accent mb-4 tracking-wider uppercase">
              Sobre Mim
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Transformando ideias em experiências digitais
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Sou estudante de Ciência da Computação no CEUB, apaixonada por desenvolvimento 
                frontend e UI/UX. Minha jornada na programação começou com curiosidade e se 
                transformou em uma verdadeira paixão por criar interfaces elegantes e intuitivas.
              </p>
              <p>
                Ao longo do tempo, desenvolvi projetos mais avançados que me permitiram 
                aprender conceitos de backend, integrações com APIs e banco de dados. 
                Isso me proporcionou uma visão completa do desenvolvimento de aplicações web.
              </p>
              <p>
                Meu objetivo é criar experiências digitais que sejam não apenas visualmente 
                atraentes, mas também funcionais e acessíveis. Acredito que um bom design 
                deve ser intuitivo e facilitar a vida do usuário.
              </p>
            </div>
          </div>

          {/* Languages */}
          <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Globe className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Idiomas</h3>
            </div>
            <div className="space-y-5">
              {languages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-foreground font-medium">{lang.name}</span>
                    <span className="text-muted-foreground text-sm">{lang.level}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000"
                      style={{ width: `${lang.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
