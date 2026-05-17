"use client"

import { Mail, Linkedin, Github, ExternalLink, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactLinks = [
  {
    name: "Email",
    value: "isadoraslavov@gmail.com",
    href: "mailto:isadoraslavov@gmail.com",
    icon: Mail,
    color: "from-red-500 to-orange-500",
  },
  {
    name: "LinkedIn",
    value: "Isadora Slavov",
    href: "https://www.linkedin.com/in/isadora-slavov-222b36395",
    icon: Linkedin,
    color: "from-blue-600 to-blue-400",
  },
  {
    name: "GitHub",
    value: "@isadoraslavov",
    href: "https://github.com/isadoraslavov",
    icon: Github,
    color: "from-gray-700 to-gray-500",
  },
]

export function ContactSection() {
  return (
    <section id="contato" className="py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-accent mb-4 tracking-wider uppercase">
            Contato
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Vamos conversar?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Estou sempre aberta a novas oportunidades, colaborações e conversas sobre tecnologia. Sinta-se à vontade para entrar em contato!
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Contact Cards */}
          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {contactLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.name !== "Email" ? "_blank" : undefined}
                rel={link.name !== "Email" ? "noopener noreferrer" : undefined}
                className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${link.color} mb-4`}>
                  <link.icon className="h-6 w-6 text-card" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">{link.name}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  {link.value}
                  <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12 text-center border border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Interessado em trabalhar juntos?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              Seja para um projeto, estágio ou apenas trocar ideias sobre desenvolvimento, ficarei feliz em ouvir você!
            </p>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
            >
              <a href="mailto:isadoraslavov@gmail.com">
                <Send className="mr-2 h-5 w-5" />
                Enviar Mensagem
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
