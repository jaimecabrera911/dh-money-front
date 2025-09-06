import Header from "./Header";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
  userName?: string;
}

export default function DashboardLayout({ children, userName = "Usuario" }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header isAuthenticated={true} userName={userName} />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 ml-64 pt-16 bg-gray-50">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
