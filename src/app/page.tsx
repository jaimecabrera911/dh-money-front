import Image from "next/image";
import Link from "next/link";
import FeatureCard from "../components/FeatureCard";
import FeatureCardMobile from "../components/FeatureCardMobile";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "700"] });

export default function Home() {
  return (
    <div className={`${openSans.className} min-h-screen bg-[#3a393e] overflow-x-hidden`}>
      {/* Background with hero image */}
      <div 
        className="relative min-h-screen bg-cover bg-center bg-no-repeat flex flex-col"
        style={{
          backgroundImage: 'url(/background.png)'
        }}
      >
        {/* Header */}
        <Header isAuthenticated={false} />

        {/* Main content wrapper */}
        <div className="relative w-full max-w-[1440px] mx-auto h-[520px] sm:h-[600px] lg:h-[540px] px-4 sm:px-0 flex-1">
          {/* Hero section */}
          <div className="absolute top-0 left-0 w-full h-full bg-[#3a393e26] px-6 sm:px-12 pt-24 sm:pt-28 pb-14 sm:pb-20 flex flex-col justify-start z-10">
            <h1 className="text-white text-4xl md:text-5xl lg:text-5xl leading-tight md:leading-[58px] max-w-[520px] mb-4 md:mb-6">
              De ahora en adelante, hacés más con tu dinero
            </h1>
            <p className="text-[#c1fd35] text-3xl md:text-4xl lg:text-[34px] leading-tight md:leading-[50px]">
              <span className="font-normal">Tu nueva </span>
              <span className="font-bold">billetera virtual</span>
            </p>
          </div>

          {/* Green bottom section - Desktop */}
          <div className="hidden lg:block absolute bottom-[-121px] left-0 w-full h-[148px] bg-[#c1fd35] rounded-t-[30px] shadow-lg"></div>

          {/* Green rounded background - Mobile/Tablet */}
          <div className="lg:hidden absolute left-0 w-full bg-[#c1fd35] rounded-t-[30px] shadow-lg z-[5] top-[360px] sm:top-[420px] md:top-[460px] h-[520px] sm:h-[560px]"></div>

          {/* Feature cards - Desktop layout */}
          <div className="hidden lg:block">
            <FeatureCard
              title="Transferí dinero"
              description="Desde Digital Money House vas a poder transferir dinero a otras cuentas, asi como también recibir transferencias y nuclear tu capital en nuestra billetera virtual"
              className="absolute bottom-[-94px] left-[213px] w-[500px] h-[246px]"
            />

            <FeatureCard
              title="Pago de servicios"
              description="Pagá mensualmente los servicios en 3 simples clicks. Facil, rápido y conveniente. Olvidate de las facturas en papel"
              className="absolute bottom-[-94px] left-[726px] w-[500px] h-[246px]"
            />
          </div>
        </div>

        {/* Feature cards - Mobile/Tablet layout */}
        <div className="lg:hidden relative z-20 mt-8 px-4 space-y-6 mb-24">
          <FeatureCardMobile
            title="Transferí dinero"
            description="Desde Digital Money House vas a poder transferir dinero a otras cuentas, asi como también recibir transferencias y nuclear tu capital en nuestra billetera virtual"
          />

          <FeatureCardMobile
            title="Pago de servicios"
            description="Pagá mensualmente los servicios en 3 simples clicks. Facil, rápido y conveniente. Olvidate de las facturas en papel"
          />
        </div>
      </div>

      {/* Spacer for desktop cards */}
      <div className="hidden lg:block h-32"></div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
