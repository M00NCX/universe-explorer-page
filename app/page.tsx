import Header from 'components/Header';
import Hero from 'components/Hero';
import Features from 'components/Features';
import Section from 'components/Section';
import Footer from 'components/Footer';
import Customers from 'components/Customers';
import Image from 'next/image';
import Accordion from 'components/Accordion';
import Reviews from 'components/Reviews';
import Download from 'components/Download';
import Media from 'components/Media';

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <Header />
      <main>
        <Hero />
        <Features />
        <Section
          leftHalf={
            <>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-900 dark:text-white mb-4">
                Sobre o Explorador do Universo{' '}
              </h2>
              <p className="text-xl font-light">
                Criado por apaixonados por ciência e tecnologia, o Explorador do
                Universo transforma o aprendizado da astronomia em uma
                experiência gamificada e imersiva. Desde o NASA Space Apps até a
                Campus Mobile, estamos levando o conhecimento além das
                fronteiras!
              </p>
            </>
          }
          rightHalf={
            <Image
              src={'/products/phone.png'}
              alt="section-image"
              width={600}
              height={200}
              className="w-1/2 h-auto"
            />
          }
        />
        <Customers />
        <Section
          leftHalf={<Accordion />}
          rightHalf={
            <div className="flex flex-col justify-end">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-900 dark:text-white mb-4">
                Para Quem é o Explorador do Universo?
              </h2>
              <p className="text-xl font-light">
                Se você é estudante, educador ou entusiasta da astronomia, este
                jogo é para você! Nosso objetivo é democratizar o ensino da
                ciência e inspirar a próxima geração de exploradores espaciais."
              </p>
            </div>
          }
        />
        <Media />
        <Download />
      </main>
      <Footer />
    </div>
  );
}
