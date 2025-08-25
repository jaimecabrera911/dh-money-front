'use client';

import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import { CheckCircle } from 'lucide-react';

export default function RegisterSuccessPage() {
  const router = useRouter();

  const handleContinue = () => {
    router.push('/login');
  };

  return (
    <main className="flex-1 bg-[#201f22] flex flex-col items-center justify-center px-5 py-[125px]">
      <div className="flex flex-col items-center max-w-[531px] w-full">
        {/* Título */}
        <h1 className="text-white text-6xl font-semibold text-center leading-[90px] mb-8">
          Registro Exitoso
        </h1>
        
        {/* Ícono de check */}
        <div className="mb-8">
          <div className="w-[92px] h-[95px] flex items-center justify-center">
            <CheckCircle 
              size={80} 
              className="text-[#c1fd35]" 
              strokeWidth={3}
            />
          </div>
        </div>
        
        {/* Mensaje de confirmación */}
        <p className="text-white text-base text-center max-w-[507px] mb-16 leading-5">
          Hemos enviado un correo de confirmación para validar tu email,
          por favor revísalo para iniciar sesión
        </p>
        
        {/* Botón Continuar */}
        <div className="flex justify-center">
          <Button
            onClick={handleContinue}
            variant="primary"
            className=""
          >
            Continuar
          </Button>
        </div>
      </div>
    </main>
  );
}