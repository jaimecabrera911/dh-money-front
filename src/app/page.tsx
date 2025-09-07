import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "700"] });

export default function Home() {
  return (
    <div 
      className="min-h-screen w-screen relative overflow-hidden" 
      style={{ 
        backgroundColor: '#000000',
        backgroundImage: 'url(/background.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        height: '100vh',
        width: '100vw'
      }}
    >
      {/* Header - Outside of main content */}
      <Header/>
      
      {/* Content */}
      <div className="relative z-10 min-h-screen w-full flex flex-col pt-16">

        {/* Hero Content */}
        <div className="flex-1 flex items-center justify-start px-6 mb-40 md:mb-0">
          <div id="hero-content" className="max-w-md">
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2 leading-tight">
              De ahora en adelante, hacés más con tu dinero
            </h1>
            <p className="text-xl font-semibold text-lime-400">Tu nueva billetera virtual</p>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="relative">
          <div className="absolute bottom-16 left-0 right-0 z-20">
            <div className="max-w-5xl mx-auto px-6 grid gap-8 lg:grid-cols-2">
              {/* Transfer Money Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h2 className="text-xl font-bold text-gray-900 mb-3">Transferí dinero</h2>
                <div className="w-full h-0.5 bg-lime-400 mb-4"></div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Desde Digital Money House vas a poder transferir dinero a otras cuentas, así como también recibir
                  transferencias y nuclear tu capital en nuestra billetera virtual
                </p>
              </div>

              {/* Service Payments Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h2 className="text-xl font-bold text-gray-900 mb-3">Pago de servicios</h2>
                <div className="w-full h-0.5 bg-lime-400 mb-4"></div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Pagá mensualmente los servicios en 3 simples clicks. Fácil, rápido y conveniente. Olvidate de las
                  facturas en papel
                </p>
              </div>
            </div>
          </div>

          <div className="w-full bg-lime-400 py-16 relative z-10 rounded-t-3xl h-[386px] md:h-[300px] lg:h-auto"></div>

          <Footer/>
        </div>
      </div>
    </div>
  );
}
