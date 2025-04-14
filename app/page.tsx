import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronRight,
  Star,
  Trophy,
  BookOpen,
  School,
  Users,
  Send,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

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
          <span className="text-lg font-bold tracking-wider">
            EXPLORADOR DO UNIVERSO
          </span>
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link
            href="#recursos"
            className="text-sm font-medium hover:text-primary"
          >
            Recursos
          </Link>
          <Link
            href="#publico"
            className="text-sm font-medium hover:text-primary"
          >
            Para Quem
          </Link>
          <Link
            href="#contato"
            className="text-sm font-medium hover:text-primary"
          >
            Contato
          </Link>
        </nav>
        <Button
          href="https://explorador-universo-main.vercel.app/"
          className="hidden md:flex bg-purple-600 hover:bg-purple-700 "
        >
          Experimente Grátis
        </Button>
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
                  Um jogo educacional com visual pixelado que ensina sobre
                  exoplanetas através de torneios e modo história.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button className="bg-purple-600 hover:bg-purple-700">
                  Saiba Mais <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="border-purple-600 text-purple-400 hover:bg-purple-950/30"
                >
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

      {/* O Universo na Ponta dos Seus Dedos Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-black to-purple-950/70 relative">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="stars-small"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              O Universo na Ponta dos Seus Dedos
            </h2>
            <p className="text-xl text-gray-300 md:text-2xl">
              Explore, aprenda e descubra os segredos do cosmos com um jogo
              interativo e educativo. Sua jornada pelo universo começa agora!
            </p>
            <div className="mt-6">
              <Button className="bg-purple-600 hover:bg-purple-700 text-lg px-8 py-6 h-auto">
                Comece Sua Exploração
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="recursos"
        className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-purple-950/70 to-black"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-purple-900 px-3 py-1 text-sm">
                Recursos Incríveis
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
                Aprenda Explorando o Universo
              </h2>
              <p className="max-w-[900px] text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Descubra os recursos que tornam o Explorador do Universo uma
                experiência educacional única e divertida.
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
                    Participe de torneios interativos onde os alunos podem
                    competir entre si ou contra outras escolas, testando seus
                    conhecimentos sobre exoplanetas e astronomia.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-purple-900/30 border-purple-600">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-green-400" />
                    Modo História
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Uma jornada educacional pelo universo
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-200">
                    Embarque em uma aventura narrativa onde cada capítulo revela
                    novos conhecimentos sobre exoplanetas, sistemas solares e
                    fenômenos espaciais.
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className="relative h-[300px] w-full sm:h-[400px] rounded-lg overflow-hidden pixel-border border-4 border-purple-600">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Recursos do jogo"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-black to-purple-950/50 relative">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="stars-medium"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
              Por que Explorar o Universo Conosco?
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col items-center text-center p-4 rounded-lg bg-purple-900/20 border border-purple-600/30 hover:bg-purple-900/30 transition-colors">
              <div className="text-4xl mb-4">🌌</div>
              <h3 className="text-xl font-bold mb-2">
                Descubra Novos Exoplanetas
              </h3>
              <p className="text-gray-300">
                Explore sistemas estelares reais e aprenda sobre exoplanetas
                usando dados científicos.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-4 rounded-lg bg-purple-900/20 border border-purple-600/30 hover:bg-purple-900/30 transition-colors">
              <div className="text-4xl mb-4">🕹️</div>
              <h3 className="text-xl font-bold mb-2">
                Gameplay Interativo e Gamificado
              </h3>
              <p className="text-gray-300">
                Aprenda resolvendo desafios e completando missões enquanto se
                torna um verdadeiro explorador do espaço!
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-4 rounded-lg bg-purple-900/20 border border-purple-600/30 hover:bg-purple-900/30 transition-colors">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-bold mb-2">
                Ciência Acessível para Todos
              </h3>
              <p className="text-gray-300">
                Conteúdo baseado em descobertas reais, adaptado para estudantes,
                professores e curiosos.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-4 rounded-lg bg-purple-900/20 border border-purple-600/30 hover:bg-purple-900/30 transition-colors">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold mb-2">
                Experiência Educativa Imersiva
              </h3>
              <p className="text-gray-300">
                Storytelling envolvente e pixel art nostálgico para tornar o
                aprendizado divertido.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-4 rounded-lg bg-purple-900/20 border border-purple-600/30 hover:bg-purple-900/30 transition-colors">
              <div className="text-4xl mb-4">🛰️</div>
              <h3 className="text-xl font-bold mb-2">
                Tecnologia Baseada em Dados Reais
              </h3>
              <p className="text-gray-300">
                Simulações 3D, aprendizado interativo e visualizações inspiradas
                por missões da NASA.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-4 rounded-lg bg-purple-900/20 border border-purple-600/30 hover:bg-purple-900/30 transition-colors">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-2">
                Missões e Desafios Científicos
              </h3>
              <p className="text-gray-300">
                Teste seus conhecimentos completando desafios astronômicos e
                desbloqueando descobertas incríveis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section
        id="publico"
        className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-purple-950 to-black"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
                Para Quem é o Explorador do Universo?
              </h2>
              <p className="max-w-[900px] text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Nossa plataforma foi desenvolvida pensando em diferentes
                públicos do setor educacional.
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
                  Uma forma divertida e interativa de aprender sobre astronomia
                  e exoplanetas, com desafios que estimulam a curiosidade e o
                  pensamento científico.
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
                  Uma ferramenta educacional completa que pode ser integrada ao
                  currículo escolar, oferecendo relatórios de desempenho e
                  acompanhamento pedagógico.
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
                  Uma oportunidade de parceria para desenvolver conteúdos
                  educacionais digitais alinhados com materiais didáticos
                  existentes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="sobre"
        className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-black to-purple-950/70 relative"
      >
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="stars-large"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="relative h-[300px] w-full sm:h-[400px] rounded-lg overflow-hidden pixel-border border-4 border-purple-600">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Sobre o Explorador do Universo"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-white">
                Sobre o Explorador do Universo
              </h2>
              <p className="text-gray-300">
                Criado por apaixonados por ciência e tecnologia, o Explorador do
                Universo transforma o aprendizado da astronomia em uma
                experiência gamificada e imersiva. Desde o NASA Space Apps até a
                Campus Mobile, estamos levando o conhecimento além das
                fronteiras!
              </p>
              <p className="text-gray-300">
                Se você é estudante, educador ou entusiasta da astronomia, este
                jogo é para você! Nosso objetivo é democratizar o ensino da
                ciência e inspirar a próxima geração de exploradores espaciais.
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button className="bg-purple-600 hover:bg-purple-700">
                  Nossa História
                </Button>
                <Button
                  variant="outline"
                  className="border-purple-600 text-purple-400 hover:bg-purple-950/30"
                >
                  Equipe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-purple-950/70 to-black">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-white">
              Parceiros que apoiam nossa jornada 🚀
            </h2>
            <p className="max-w-[900px] text-gray-300 md:text-xl/relaxed">
              Contamos com o apoio de instituições que acreditam no poder da
              educação e da tecnologia.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12 items-center justify-items-center">
            <div className="bg-white/10 p-6 rounded-lg h-24 w-full flex items-center justify-center">
              <Image
                src="/placeholder.svg?height=80&width=160"
                alt="Logo Parceiro 1"
                width={160}
                height={80}
                className="object-contain"
              />
            </div>
            <div className="bg-white/10 p-6 rounded-lg h-24 w-full flex items-center justify-center">
              <Image
                src="/placeholder.svg?height=80&width=160"
                alt="Logo Parceiro 2"
                width={160}
                height={80}
                className="object-contain"
              />
            </div>
            <div className="bg-white/10 p-6 rounded-lg h-24 w-full flex items-center justify-center">
              <Image
                src="/placeholder.svg?height=80&width=160"
                alt="Logo Parceiro 3"
                width={160}
                height={80}
                className="object-contain"
              />
            </div>
            <div className="bg-white/10 p-6 rounded-lg h-24 w-full flex items-center justify-center">
              <Image
                src="/placeholder.svg?height=80&width=160"
                alt="Logo Parceiro 4"
                width={160}
                height={80}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-black to-purple-950/50"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
              FAQ
            </h2>
            <p className="max-w-[700px] text-gray-300 md:text-xl/relaxed">
              Perguntas frequentes sobre o Explorador do Universo
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-6">
              <div className="bg-purple-900/20 border border-purple-600/30 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-2">
                  Inovação no Ensino de Ciências
                </h3>
                <p className="text-gray-300">
                  O Explorador do Universo utiliza tecnologias inovadoras para
                  tornar o aprendizado de ciências mais acessível e envolvente.
                  Através de visualizações interativas e simulações baseadas em
                  dados reais, transformamos conceitos complexos em experiências
                  intuitivas.
                </p>
              </div>
              <div className="bg-purple-900/20 border border-purple-600/30 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-2">
                  Gamificação para Engajamento
                </h3>
                <p className="text-gray-300">
                  Utilizamos elementos de jogos como missões, conquistas e
                  competições para aumentar o engajamento dos estudantes. Nossa
                  abordagem gamificada torna o aprendizado mais divertido e
                  motivador, incentivando a exploração contínua do conteúdo.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-purple-900/20 border border-purple-600/30 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-2">
                  Solução Educacional para Escolas e Editoras
                </h3>
                <p className="text-gray-300">
                  Oferecemos uma plataforma completa que pode ser integrada ao
                  currículo escolar, com relatórios de desempenho, material de
                  apoio para professores e conteúdo alinhado com a BNCC. Para
                  editoras, disponibilizamos oportunidades de parceria para
                  desenvolvimento de conteúdo digital complementar.
                </p>
              </div>
              <div className="bg-purple-900/20 border border-purple-600/30 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-2">
                  Para Quem é o Explorador do Universo?
                </h3>
                <p className="text-gray-300">
                  Nosso jogo é ideal para estudantes do ensino fundamental e
                  médio, educadores que buscam recursos inovadores para suas
                  aulas, e entusiastas da astronomia de todas as idades.
                  Desenvolvemos o conteúdo para ser acessível e envolvente para
                  diferentes níveis de conhecimento.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Media Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-purple-950/50 to-black">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
              Na Mídia
            </h2>
            <p className="max-w-[700px] text-gray-300 md:text-xl/relaxed">
              Confira algumas matérias e reportagens sobre o Explorador do
              Universo
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="bg-purple-900/20 border border-purple-600/30 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-2">
                Campus Mobile: conheça os projetos finalistas da 13ª edição
              </h3>
              <p className="text-gray-300 mb-4">
                Nosso projeto foi finalista da 13ª edição do Campus Mobile na
                categoria Educação, destacando como usamos a tecnologia para
                ensinar sobre exoplanetas.
              </p>
              <Link
                href="https://www.institutoclaro.org.br/nossas-novidades/campus-mobile-conheca-os-projetos-finalistas-da-13a-edicao/"
                className="inline-flex items-center text-purple-400 hover:text-purple-300"
              >
                Leia a matéria <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <div className="bg-purple-900/20 border border-purple-600/30 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-2">
                Equipe da Univasf é finalista na 13ª edição do Campus Mobile com
                jogo educativo
              </h3>
              <p className="text-gray-300 mb-4">
                O projeto tem como objetivo ensinar ciências e astronomia para
                crianças do ensino fundamental ao ensino médio de forma
                interativa e divertida. Confira a matéria completa!
              </p>
              <Link
                href="https://www.carlosbritto.com/equipe-da-univasf-e-finalista-na-13a-edicao-do-campus-mobile-com-jogo-educativo/#:~:text=A%20equipe%20formada%20por%20Adryelle,%C3%A0%20final%20do%20Campus%20Mobile."
                className="inline-flex items-center text-purple-400 hover:text-purple-300"
              >
                Leia a matéria <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <div className="bg-purple-900/20 border border-purple-600/30 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-2">
                A equipe da Univasf, composta por Adryelle Thayne, José Henrique
                e Rafael Hernanni, alcançou a final do Campus Mobile...
              </h3>
              <p className="text-gray-300 mb-4">
                O grupo desenvolveu o jogo “Explorador do Universo”, selecionado
                na categoria Educação, que ensina ciências e astronomia de forma
                interativa para crianças e adolescentes.
              </p>
              <Link
                href="https://redevc.com.br/2025/02/17/equipe-da-univasf-e-finalista-no-campus-mobile-com-jogo-educativo/"
                className="inline-flex items-center text-purple-400 hover:text-purple-300"
              >
                Leia a matéria <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Capture Section */}
      <section
        id="contato"
        className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-black to-purple-950/50"
      >
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-white">
                  Quer saber mais sobre o Explorador do Universo?
                </h2>
                <p className="max-w-[600px] text-gray-300 md:text-xl/relaxed">
                  Preencha o formulário e entraremos em contato para mostrar
                  como o jogo pode transformar o aprendizado sobre exoplanetas e
                  astronomia.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <p className="text-gray-200">
                    Acesso antecipado para escolas parceiras
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <p className="text-gray-200">
                    Demonstração personalizada para sua instituição
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <p className="text-gray-200">
                    Suporte para implementação educacional
                  </p>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <Card className="w-full max-w-md bg-purple-900/30 border-purple-600">
                <CardHeader>
                  <CardTitle className="text-white">Entre em Contato</CardTitle>
                  <CardDescription className="text-gray-300">
                    Preencha seus dados para receber mais informações
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="grid gap-4">
                    <div className="grid gap-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium text-gray-200"
                      >
                        Nome
                      </label>
                      <Input
                        id="name"
                        placeholder="Seu nome completo"
                        className="bg-purple-950/50 border-purple-600"
                      />
                    </div>
                    <div className="grid gap-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium text-gray-200"
                      >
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
                      <label
                        htmlFor="institution"
                        className="text-sm font-medium text-gray-200"
                      >
                        Instituição
                      </label>
                      <Input
                        id="institution"
                        placeholder="Nome da escola ou empresa"
                        className="bg-purple-950/50 border-purple-600"
                      />
                    </div>
                    <div className="grid gap-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-gray-200"
                      >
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
                <span className="text-sm font-bold tracking-wider">
                  EXPLORADOR DO UNIVERSO
                </span>
              </Link>
              <p className="text-xs text-gray-400">A aventura nunca acaba.</p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium">Contato</h3>
              <p className="text-xs text-gray-400">
                contato@exploradoruniverso.com.br
              </p>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-400 hover:text-white"
                >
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
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="5"
                      ry="5"
                    ></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  <span className="sr-only">Instagram</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-400 hover:text-white"
                >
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
            &copy; {new Date().getFullYear()} Explorador do Universo. Todos os
            direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
