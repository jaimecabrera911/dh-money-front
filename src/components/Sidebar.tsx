import Link from "next/link";

export default function Sidebar() {
  const menuItems = [
    { name: "Inicio", href: "/dashboard" },
    { name: "Actividad", href: "/dashboard/activity" },
    { name: "Tu perfil", href: "/dashboard/profile" },
    { name: "Cargar dinero", href: "/dashboard/load-money" },
    { name: "Pagar servicios", href: "/dashboard/pay-services" },
    { name: "Tarjetas", href: "/dashboard/cards" },
    { name: "Cerrar sesión", href: "/logout" }
  ];

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem-120px)] w-64 bg-[#c1fd35] z-40 overflow-y-auto">
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link 
                href={item.href}
                className="block w-full text-left px-4 py-3 text-black font-normal hover:font-bold transition-all duration-200"
                style={{
                  fontSize: '16px',
                  color: '#000000',
                  fontFamily: '"Open Sans", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", SimHei, Arial, Helvetica, sans-serif'
                }}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
