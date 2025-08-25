import Image from 'next/image';

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex flex-col bg-white">
      {/* Header (mantiene código y diseño existentes) */}
      <header className="bg-[#c1fd35] px-5 py-5 flex items-center justify-between h-16 w-full">
        <Image
          src="/logo.svg"
          alt="Digital Money House Logo"
          width={86}
          height={33}
          className="flex-shrink-0"
        />
        <div className="bg-[#c1fd35] rounded-md px-5 py-2.5 h-10 flex items-center justify-center">
          <span className="text-white text-sm font-bold font-['Open_Sans']"></span>
        </div>
      </header>

      {children}

      {/* Footer (mismo diseño que en la página de login) */}
      <footer className="bg-[#3a393e] px-5 py-5 h-16 flex items-center w-full">
        <p className="text-[#c1fd35] text-sm font-mono flex-shrink-0 leading-5">
          © 2022 Digital Money House
        </p>
      </footer>
    </div>
  );
}