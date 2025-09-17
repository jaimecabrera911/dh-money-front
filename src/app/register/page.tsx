'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    dni: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: string, value: string) => {
    switch (name) {
      case 'firstName':
      case 'lastName':
      case 'dni':
      case 'phone':
        return value.trim() ? '' : 'Requerido';
      case 'email': {
        if (!value.trim()) return 'Requerido';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value) ? '' : 'Email inválido';
      }
      case 'password': {
        const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,20}$/;
        return passwordRegex.test(value)
          ? ''
          : 'Usa entre 6 y 20 caracteres, con 1 mayúscula, 1 número y 1 carácter especial';
      }
      case 'confirmPassword':
        return value === form.password ? '' : 'Las contraseñas no coinciden';
      default:
        return '';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Si el campo ya fue tocado (blur), revalidar en tiempo real para limpiar el error cuando el usuario corrige
    if (touched[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    // Validar el campo específico y actualizar errores
    const fieldError = validateField(name, form[name as keyof typeof form]);
    setErrors(prev => ({ ...prev, [name]: fieldError }));
    
    // Mostrar toast solo si hay error
    if (fieldError) {
      toast.error(fieldError);
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    Object.entries(form).forEach(([name, value]) => {
      const err = validateField(name, value);
      if (err) newErrors[name] = err;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    console.log("Iniciando handleSubmit");
    // Marcar todos como tocados para mostrar errores si los hay
    setTouched(Object.keys(form).reduce((acc, key) => ({ ...acc, [key]: true }), {} as Record<string, boolean>));
    
    console.log("Form data:", form);
    
    if (!validate()) {
      console.log("Validación falló");
      toast.error('Por favor, corrige los errores en el formulario');
      return;
    }
    
    console.log("Validación exitosa, procediendo...");
    
    try {
      // Simular llamada a API de registro
      // Aquí iría el POST real a tu API de registro
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });
      
      if (response.ok) {
        console.log("Registro exitoso, navegando a /register/success");
        toast.success('¡Cuenta creada exitosamente!');
        router.push('/register/success');
      } else {
        const errorData = await response.json();
        console.log("Error en el registro:", errorData);
        toast.error(errorData.message || 'Error al crear la cuenta. Inténtalo nuevamente.');
      }
    } catch (error) {
      console.error("Error en el registro:", error);
      toast.error('Error de conexión. Inténtalo nuevamente.');
    }
  };

  const inputBase = (hasError: boolean) => `w-full h-12 md:h-14 px-5 py-3 bg-white border-2 ${hasError ? 'border-[#ee3838]' : 'border-gray-300'} rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)] text-[#201f22] text-base md:text-lg font-sans font-normal focus:outline-none leading-6`;

  return (
    <main className="flex-1 bg-[#201f22] flex flex-col items-center px-4 sm:px-8 md:px-16 lg:px-32 xl:px-64 py-10 md:py-16">
      <div className="w-full max-w-5xl">
        <h1 className="text-white text-xl md:text-2xl font-bold text-center font-sans mb-8 md:mb-10 leading-6">Crear cuenta</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 lg:gap-8 max-w-3xl mx-auto">
          {/* Nombre */}
          <div>
            <input name="firstName" placeholder="Nombre*" value={form.firstName} onChange={handleChange} onBlur={handleBlur} className={inputBase(!!errors.firstName && !!touched.firstName)} />
            {touched.firstName && errors.firstName && (
              <p className="text-[#da0000] text-xs italic mt-1">{errors.firstName}</p>
            )}
          </div>

          {/* Apellido */}
          <div>
            <input name="lastName" placeholder="Apellido*" value={form.lastName} onChange={handleChange} onBlur={handleBlur} className={inputBase(!!errors.lastName && !!touched.lastName)} />
            {touched.lastName && errors.lastName && (
              <p className="text-[#da0000] text-xs italic mt-1">{errors.lastName}</p>
            )}
          </div>

          {/* DNI */}
          <div>
            <input name="dni" placeholder="DNI*" value={form.dni} onChange={handleChange} onBlur={handleBlur} className={inputBase(!!errors.dni && !!touched.dni)} />
            {touched.dni && errors.dni && (
              <p className="text-[#da0000] text-xs italic mt-1">{errors.dni}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <input name="email" placeholder="Correo electrónico*" value={form.email} onChange={handleChange} onBlur={handleBlur} className={inputBase(!!errors.email && !!touched.email)} />
            {touched.email && errors.email && (
              <p className="text-[#da0000] text-xs italic mt-1">{errors.email}</p>
            )}
          </div>

          {/* Texto de ayuda contraseña */}
          <div className="md:col-span-2 text-[#cfcfcf] text-xs md:text-sm leading-5">Usa entre 6 y 20 caracteres (debe contener al menos 1 carácter especial, una mayúscula y un número)</div>

          {/* Password */}
          <div>
            <input name="password" type="password" placeholder="Contraseña*" value={form.password} onChange={handleChange} onBlur={handleBlur} className={inputBase(!!errors.password && !!touched.password)} />
            {touched.password && errors.password && (
              <p className="text-[#da0000] text-xs italic mt-1">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <input name="confirmPassword" type="password" placeholder="Confirmar contraseña*" value={form.confirmPassword} onChange={handleChange} onBlur={handleBlur} className={inputBase(!!errors.confirmPassword && !!touched.confirmPassword)} />
            {touched.confirmPassword && errors.confirmPassword && (
              <p className="text-[#da0000] text-xs italic mt-1">{errors.confirmPassword}</p>
            )}
          </div>

          {/* Teléfono (columna izquierda) */}
          <div>
            <input name="phone" placeholder="Teléfono*" value={form.phone} onChange={handleChange} onBlur={handleBlur} className={inputBase(!!errors.phone && !!touched.phone)} />
            {touched.phone && errors.phone && (
              <p className="text-[#da0000] text-xs italic mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Botón (columna derecha, junto al teléfono en md+) */}
          <div className="w-full">
            <Button onClick={handleSubmit} variant="primary" className="w-full h-12 md:h-14">
              Crear cuenta
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}