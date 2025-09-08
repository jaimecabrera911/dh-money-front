'use client';

import { useState } from 'react';
import Button from '@/components/Button';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function LoginAuth() {
  // Steps: 'email' -> 'password'
  const [step, setStep] = useState<'email' | 'password'>('email');

  // Email state and validation
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  // Password state and validation
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  
  // Loading state
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter()

  const handleEmailContinue = () => {
    // Validación mínima segura en cliente: campo requerido
    if (!email.trim()) {
      setEmailError('Ingresá tu e-mail');
      return;
    }
    setEmailError('');
    setStep('password');
  };

  const handlePasswordContinue = async (e: React.MouseEvent<HTMLButtonElement>) => {
    setPasswordError('');
    e.preventDefault();
    
    setIsLoading(true);
    
    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      console.log("CREDENTIALS",email,password);
      console.log("RES", res);

      if (res?.error) {
        toast.error('Credenciales incorrectas. Por favor, verificá tu email y contraseña.');
      } else {
        router.push("/dashboard");
      }
    } catch (error) {
      toast.error('Error al iniciar sesión. Intentá nuevamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <> 
      {/* Main Content */}
      <main className="flex-1 bg-[#201f22] flex flex-col items-center justify-center px-4 sm:px-8 md:px-16 lg:px-32 xl:px-64 py-20 md:py-32">
        <div className="w-full max-w-[360px] space-y-5">
          {/* Step title */}
          {step === 'email' ? (
            <h1 className="text-white text-xl font-bold text-center font-sans mb-10 leading-6">
              ¡Hola! Ingresá tu e-mail
            </h1>
          ) : (
            <h1 className="text-white text-xl font-bold text-center font-sans mb-10 leading-6">
              Ingresá tu contraseña
            </h1>
          )}

          {/* Email Step */}
          {step === 'email' && (
            <>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  placeholder="nombre@correo.com"
                  className={`w-full h-16 px-5 py-4 bg-white border-2 ${emailError ? 'border-[#ee3838]' : 'border-gray-300'} rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)] text-[#201f22] text-lg font-sans font-normal focus:outline-none leading-6`}
                />
              </div>

              <Button 
                onClick={handleEmailContinue}
                variant="primary"
                className="w-full h-16 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)]"
              >
                Continuar
              </Button>

              <Button 
                onClick={() => {/* lógica de crear cuenta si aplica */}}
                variant="secondary"
                className="w-full h-16 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)]"
              >
                Crear cuenta
              </Button>

              {emailError && (
                <p className="text-[#da0000] text-[15px] italic font-sans text-center mt-5 leading-5">
                  {emailError}
                </p>
              )}
            </>
          )}

          {/* Password Step */}
          {step === 'password' && (
            <>
              <div className="relative">
                <input
                  title='password'
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError('');
                  }}
                  placeholder=""
                  className={`w-full h-16 px-5 py-4 bg-white border-2 ${passwordError ? 'border-[#ee3838]' : 'border-gray-300'} rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)] text-[#201f22] text-lg font-sans font-normal focus:outline-none leading-6`}
                />
              </div>

              <Button 
                onClick={handlePasswordContinue}
                variant="primary"
                className="w-full h-16 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)]"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Validando...
                  </div>
                ) : (
                  'Continuar'
                )}
              </Button>

              {passwordError && (
                <p className="text-[#da0000] text-[15px] italic font-sans text-center mt-5 leading-5">
                  {passwordError}
                </p>
              )}
            </>
          )}
        </div>
      </main>


    </>
  );
}