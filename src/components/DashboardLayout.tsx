import Header from "./Header";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
  userName?: string;
}

export default function DashboardLayout({ children, userName = "Usuario" }: DashboardLayoutProps) {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header fijo */}
      <Header isAuthenticated={true} userName={userName} homeHref="/dashboard" />
      
      {/* Contenedor principal con sidebar y contenido */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar fijo */}
        <Sidebar />
        
        {/* Área de contenido scrolleable */}
        <main className="flex-1 ml-64 bg-gray-50 flex flex-col">
          <div className="flex-1 overflow-y-auto p-6">
            {children}
          </div>
        </main>
      </div>
      
      {/* Footer fijo al final de la pantalla */}
      <Footer />
    </div>
  );
}
