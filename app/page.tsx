import Link from "next/link"
import Image from "next/image"
import { ChevronRight, Star, Trophy, BookOpen, School, Users, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      {/* Header */}
      <header className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="#" className="flex items-center gap-2">
          <div className="relative h-10 w-10">
            <Image
              src="/placeholder.svg?height=40&width=40"
              alt="Logo Explorador do Universo"
              fill
              className="object-contain"
            />
          </div>
          <span className="text-lg font-bold tracking-wider">EXPLORADOR DO UNIVERSO</span>
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link href="#recursos" className="text-sm font-medium hover:text-primary">
            Recursos
          </Link>
          <Link href="#publico" className="text-sm font-medium hover:text-primary">
            Para Quem
          </Link>
          <Link href="#contato" className="text-sm font-medium hover:text-primary">
            Contato
          </Link>
        </nav>
        <Button className="hidden md:flex bg-purple-600 hover:bg-purple-700">Experimente Grátis</Button>
      </header>

      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 relative overflow-hidden">
        {/* Animated stars background */}
        <div className="absolute inset-0 z-0">
          <div className="stars-small"></div>
          <div className="stars-medium"></div>
          <div className="stars-large"></div>
        </div>

        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                  Explore Exoplanetas em um Jogo Educacional Incrível
                </h1>
                <p className="max-w-[600px] text-gray-300 md:text-xl">
                  Um jogo educacional com visual pixelado que ensina sobre exoplanetas através de torneios e modo
                  história.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button className="bg-purple-600 hover:bg-purple-700">
                  Saiba Mais <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-950/30">
                  Para Escolas
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] lg:h-[500px] lg:w-[500px] border-4 border-purple-600 rounded-lg overflow-hidden pixel-border">
                <Image
                  src="/placeholder.svg?height=500&width=500"
                  alt="Explorador do Universo - Gameplay"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="recursos" className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-black to-purple-950">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-purple-900 px-3 py-1 text-sm">Recursos Incríveis</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
                Aprenda Explorando o Universo
              </h2>
              <p className="max-w-[900px] text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Descubra os recursos que tornam o Explorador do Universo uma experiência educacional única e divertida.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
            <div className="grid gap-6">
              <Card className="bg-purple-900/30 border-purple-600">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-400" />
                    Modo Torneio
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Competições emocionantes para testar conhecimentos
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-200">
                    Participe de torneios interativos onde os alunos podem competir entre si ou contra outras escolas,
                    testando seus conhecimentos sobre exoplanetas e astronomia.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-purple-900/30 border-purple-600">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-green-400" />
                    Modo História
                  </CardTitle>
                  <CardDescription className="text-gray-300">Uma jornada educacional pelo universo</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-200">
                    Embarque em uma aventura narrativa onde cada capítulo revela novos conhecimentos sobre exoplanetas,
                    sistemas solares e fenômenos espaciais.
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className="relative h-[300px] w-full sm:h-[400px] rounded-lg overflow-hidden pixel-border border-4 border-purple-600">
              <Image src="/placeholder.svg?height=400&width=600" alt="Recursos do jogo" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section id="publico" className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-purple-950 to-black">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
                Para Quem é o Explorador do Universo?
              </h2>
              <p className="max-w-[900px] text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Nossa plataforma foi desenvolvida pensando em diferentes públicos do setor educacional.
              </p>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
            <Card className="bg-blue-900/30 border-blue-600">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-400" />
                  Alunos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-200">
                  Uma forma divertida e interativa de aprender sobre astronomia e exoplanetas, com desafios que
                  estimulam a curiosidade e o pensamento científico.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-green-900/30 border-green-600">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <School className="h-5 w-5 text-green-400" />
                  Escolas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-200">
                  Uma ferramenta educacional completa que pode ser integrada ao currículo escolar, oferecendo relatórios
                  de desempenho e acompanhamento pedagógico.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-yellow-900/30 border-yellow-600 sm:col-span-2 lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-yellow-400" />
                  Editoras
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-200">
                  Uma oportunidade de parceria para desenvolver conteúdos educacionais digitais alinhados com materiais
                  didáticos existentes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Lead Capture Section */}
      <section id="contato" className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-black to-purple-950/50">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-white">
                  Quer saber mais sobre o Explorador do Universo?
                </h2>
                <p className="max-w-[600px] text-gray-300 md:text-xl/relaxed">
                  Preencha o formulário e entraremos em contato para mostrar como o jogo pode transformar o aprendizado
                  sobre exoplanetas e astronomia.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <p className="text-gray-200">Acesso antecipado para escolas parceiras</p>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <p className="text-gray-200">Demonstração personalizada para sua instituição</p>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <p className="text-gray-200">Suporte para implementação educacional</p>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <Card className="w-full max-w-md bg-purple-900/30 border-purple-600">
                <CardHeader>
                  <CardTitle>Entre em Contato</CardTitle>
                  <CardDescription className="text-gray-300">
                    Preencha seus dados para receber mais informações
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="grid gap-4">
                    <div className="grid gap-2">
                      <label htmlFor="name" className="text-sm font-medium text-gray-200">
                        Nome
                      </label>
                      <Input id="name" placeholder="Seu nome completo" className="bg-purple-950/50 border-purple-600" />
                    </div>
                    <div className="grid gap-2">
                      <label htmlFor="email" className="text-sm font-medium text-gray-200">
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        className="bg-purple-950/50 border-purple-600"
                      />
                    </div>
                    <div className="grid gap-2">
                      <label htmlFor="institution" className="text-sm font-medium text-gray-200">
                        Instituição
                      </label>
                      <Input
                        id="institution"
                        placeholder="Nome da escola ou empresa"
                        className="bg-purple-950/50 border-purple-600"
                      />
                    </div>
                    <div className="grid gap-2">
                      <label htmlFor="message" className="text-sm font-medium text-gray-200">
                        Mensagem (opcional)
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Como podemos ajudar?"
                        className="bg-purple-950/50 border-purple-600"
                      />
                    </div>
                    <Button className="w-full bg-purple-600 hover:bg-purple-700">
                      Enviar <Send className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-6 bg-black border-t border-purple-900">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col gap-2">
              <Link href="#" className="flex items-center gap-2">
                <div className="relative h-8 w-8">
                  <Image
                    src="/placeholder.svg?height=32&width=32"
                    alt="Logo Explorador do Universo"
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="text-sm font-bold tracking-wider">EXPLORADOR DO UNIVERSO</span>
              </Link>
              <p className="text-xs text-gray-400">
                Um jogo educacional sobre exoplanetas com modo torneio e história, com visual pixelado.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium">Links Rápidos</h3>
              <nav className="flex flex-col gap-2">
                <Link href="#recursos" className="text-xs text-gray-400 hover:text-white">
                  Recursos
                </Link>
                <Link href="#publico" className="text-xs text-gray-400 hover:text-white">
                  Para Quem
                </Link>
                <Link href="#contato" className="text-xs text-gray-400 hover:text-white">
                  Contato
                </Link>
              </nav>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium">Contato</h3>
              <p className="text-xs text-gray-400">contato@exploradoruniverso.com.br</p>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                  <span className="sr-only">Facebook</span>
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  <span className="sr-only">Instagram</span>
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                  <span className="sr-only">Twitter</span>
                </Button>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Explorador do Universo. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}
