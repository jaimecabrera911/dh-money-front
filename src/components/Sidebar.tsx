"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const menuItems = [
    { name: "Inicio", href: "/dashboard" },
    { name: "Actividad", href: "/dashboard/activities" },
    { name: "Tu perfil", href: "/dashboard/profile" },
    { name: "Cargar dinero", href: "/dashboard/load-money" },
    { name: "Pagar servicios", href: "/dashboard/pay-services" },
    { name: "Tarjetas", href: "/dashboard/cards" },
    { name: "Cerrar sesión", href: "/logout" }
  ];

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 bg-[#c1fd35] z-0 overflow-y-auto">
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link 
                href={item.href}
                className={`block w-full text-left px-4 py-3 text-black transition-all duration-200 ${
                  pathname === item.href ? 'font-black' : 'font-normal hover:font-bold'
                }`}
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
