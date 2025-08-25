'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function LoginError() {
  const [email, setEmail] = useState('mauricio.brito@digitalhouse.com');
  const [showError, setShowError] = useState(false);

  const handleContinue = () => {
    if (email === 'jaime.cabrera@digitalhouse.com') {
      setShowError(false);
      // Aquí se podría redirigir o continuar con el login
    } else {
      setShowError(true);
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };
  return (
    <div className="min-h-screen w-full flex flex-col bg-white">
      {/* Header */}
      <header className="bg-[#c1fd35] px-5 py-5 flex items-center justify-between h-16 w-full">
        <Image
          src="/logo.svg"
          alt="Digital Money House Logo"
          width={86}
          height={33}
          className="flex-shrink-0"
        />
        <div className="bg-[#c1fd35] rounded-md px-5 py-2.5 h-10 flex items-center justify-center">
          <span className="text-white text-sm font-bold font-['Open_Sans']">
            {/* Empty responsive button as per Figma */}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-[#201f22] flex flex-col items-center justify-center px-4 sm:px-8 md:px-16 lg:px-32 xl:px-64 py-20 md:py-32">
        <div className="w-full max-w-[360px] space-y-5">
          {/* Title */}
          <h1 className="text-white text-xl font-bold text-center font-sans mb-10 leading-6">
            ¡Hola! Ingresá tu e-mail
          </h1>

          {/* Email Input with Error */}
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="mauricio.brito@digitalhouse.com"
              className={`w-full h-16 px-5 py-4 bg-white border-2 ${showError ? 'border-[#ee3838]' : 'border-gray-300'} rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)] text-[#201f22] text-lg font-sans font-normal focus:outline-none leading-6`}
            />
          </div>

          {/* Continue Button */}
          <button 
            onClick={handleContinue}
            className="w-full h-16 bg-[#c1fd35] border border-[#c1fd35] rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)] flex items-center justify-center hover:bg-[#b0e830] transition-colors"
          >
            <span className="text-black text-base font-bold font-sans">
              Continuar
            </span>
          </button>

          {/* Create Account Button */}
          <button className="w-full h-16 bg-[#cecece] rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)] flex items-center justify-center hover:bg-[#b8b8b8] transition-colors">
            <span className="text-black text-base font-bold font-sans">
              Crear cuenta
            </span>
          </button>

          {/* Error Message */}
          {showError && (
            <p className="text-[#da0000] text-[15px] italic font-sans text-center mt-5 leading-5">
              Usuario inexistente. Vuelve a intentarlo
            </p>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#3a393e] px-5 py-5 h-16 flex items-center w-full">
        <p className="text-[#c1fd35] text-sm font-mono flex-shrink-0 leading-5">
          © 2022 Digital Money House
        </p>
      </footer>
    </div>
  );
}