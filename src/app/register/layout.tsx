'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen w-full flex flex-col bg-white">
      {/* Header - mismo diseño base, con botón "Iniciar sesión" a la derecha */}
      <header className="bg-[#c1fd35] px-5 py-5 flex items-center justify-between h-16 w-full">
        <Image
          src="/logo.svg"
          alt="Digital Money House Logo"
          width={86}
          height={33}
          className="flex-shrink-0"
        />
        {pathname !== '/register/success' && (
          <Link
            href="/login"
            className="inline-flex items-center justify-center bg-[#3a393e] text-white rounded-[5px] h-10 px-4 shadow-[0px_2px_2px_rgba(0,0,0,0.15)] text-sm font-bold hover:bg-[#323135]"
          >
            Iniciar sesión
          </Link>
        )}
      </header>

      {children}

      {/* Footer (idéntico al de login para coherencia visual) */}
      <footer className="bg-[#3a393e] px-5 py-5 h-16 flex items-center w-full">
        <p className="text-[#c1fd35] text-sm font-mono flex-shrink-0 leading-5">
          © 2022 Digital Money House
        </p>
      </footer>
    </div>
  );
}