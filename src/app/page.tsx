import Image from "next/image";
import Link from "next/link";
import FeatureCard from "../components/FeatureCard";
import FeatureCardMobile from "../components/FeatureCardMobile";
import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "700"] });

export default function Home() {
  return (
    <div className={`${openSans.className} min-h-screen bg-[#3a393e] overflow-x-hidden`}>
      {/* Background with hero image */}
      <div 
        className="relative min-h-screen bg-cover bg-center bg-no-repeat flex flex-col"
        style={{
          backgroundImage: 'url(/background.png)',
          paddingTop: '64px'
        }}
      >
        {/* Header */}
        <header className="fixed top-0 left-0 w-full bg-[#201f22] px-5 py-3 flex items-center h-16 z-50" style={{height: '64px', padding: '12px 20px'}}>
          <Image
            src="/logo-new.svg"
            alt="Digital Money House Logo"
            width={86}
            height={33}
            className="flex-shrink-0"
          />
          <div className="flex items-center ml-auto" style={{gap: '20px'}}>
            <Link href="/login" className="inline-flex items-center justify-center border border-[#c1fd35] bg-[#201f22] text-[#c1fd35] rounded font-bold transition-colors" style={{
              borderRadius: '5px',
              boxShadow: '0px 4px 4px 0px rgba(0, 0, 0, 0.1)',
              padding: '10px 19px',
              height: '40px',
              fontSize: '14px',
              fontWeight: '700',
              lineHeight: '19px',
              fontFamily: '"Open Sans", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", SimHei, Arial, Helvetica, sans-serif'
            }}>
              Ingresar
            </Link>
            <Link href="/register" className="inline-flex items-center justify-center bg-[#c1fd35] text-black rounded font-bold transition-colors" style={{
              borderRadius: '5px',
              boxShadow: '0px 4px 4px 0px rgba(0, 0, 0, 0.1)',
              padding: '10px 20px',
              height: '40px',
              fontSize: '14px',
              fontWeight: '700',
              lineHeight: '19px',
              fontFamily: '"Open Sans", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", SimHei, Arial, Helvetica, sans-serif'
            }}>
              Crear cuenta
            </Link>
          </div>
        </header>

        {/* Main content wrapper */}
        <div className="relative w-full max-w-[1440px] mx-auto h-[540px] px-4 sm:px-0 flex-1">
          {/* Hero section */}
          <div className="absolute top-0 left-0 w-full h-full bg-[#3a393e26] px-6 sm:px-12 py-16 sm:py-24 flex flex-col justify-start">
            <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl leading-tight sm:leading-[50px] max-w-[418px] mb-4 sm:mb-7">
              De ahora en adelante, hacés más con tu dinero
            </h1>
            <p className="text-[#c1fd35] text-2xl sm:text-3xl lg:text-[34px] leading-tight sm:leading-[50px]">
              <span className="font-normal">Tu nueva </span>
              <span className="font-bold">billetera virtual</span>
            </p>
          </div>

          {/* Green bottom section */}
          <div className="absolute bottom-[-121px] left-0 w-full h-[148px] bg-[#c1fd35] rounded-t-[30px] shadow-lg"></div>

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
        <div className="lg:hidden relative z-20 mt-8 px-4 space-y-6 mb-32">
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
      <footer className="relative z-10 bg-[#3a393e] py-6 px-6 sm:px-12">
        <p className="text-[#c1fd35] text-base sm:text-lg">
          © 2022 Digital Money House
        </p>
      </footer>
    </div>
  );
}
