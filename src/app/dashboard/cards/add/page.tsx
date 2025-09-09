'use client'

import { useState } from "react";
import { FaCcVisa, FaCcMastercard } from "react-icons/fa";
import { createCard, CreateCardData } from "@/services/card-service";
import { useRouter } from "next/navigation";

export default function CreditCardForm() {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [name, setName] = useState("");
  const [cvv, setCvv] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const validateCardNumber = (num: string) => /^\d{16}$/.test(num);
  const validateExpiry = (date: string) => /^(0[1-9]|1[0-2])\/(\d{2})$/.test(date);
  const validateCVV = (code: string) => /^\d{3,4}$/.test(code);
  const validateName = (text: string) => text.trim().length > 2;

  const isComplete =
    validateCardNumber(cardNumber) &&
    validateExpiry(expiry) &&
    validateCVV(cvv) &&
    validateName(name);

  const getCardType = () => {
    if (/^4/.test(cardNumber)) return "visa";
    if (/^5[1-5]/.test(cardNumber)) return "mastercard";
    return null;
  };

  const cardType = getCardType();

  const handleSubmit = async () => {
    if (!isComplete) return;
    
    setIsLoading(true);
    try {
      const cardData: CreateCardData = {
        numberCard: cardNumber,
        firstLastName: name,
        expirationDate: expiry,
        cod: cvv
      };
      
      await createCard(1, cardData); // Usando accountId = 1 por defecto
      router.push('/dashboard/cards'); // Redirigir a la lista de tarjetas
    } catch (error) {
      console.error('Error creating card:', error);
      alert('Error al crear la tarjeta. Por favor, intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      {/* Tarjeta */}
      <div
        className={`w-[420px] h-[240px] rounded-xl shadow-2xl mb-6 flex flex-col justify-between p-6 transition-colors duration-300
          ${isComplete ? "bg-[#1e1e1e] text-white" : "bg-gray-200 text-gray-500"}`}
      >
        <div className="flex justify-between items-center">
          <span></span>
          {cardType === "visa" && <FaCcVisa size={42} className="text-white" />}
          {cardType === "mastercard" && (
            <FaCcMastercard size={42} className="text-white" />
          )}
          {!cardType && <span className="text-lg">****</span>}
        </div>
        <div className="text-xl tracking-widest font-mono">
          {cardNumber
            ? cardNumber.replace(/(.{4})/g, "$1 ").trim()
            : "**** **** **** ****"}
        </div>
        <div className="flex justify-between items-end text-base">
          <span className="uppercase">{name || "NOMBRE DEL TITULAR"}</span>
          <span>{expiry || "MM/YY"}</span>
        </div>
      </div>

      {/* Formulario */}
      <form className="grid grid-cols-2 gap-4 w-[420px]">
        <input
          type="text"
          placeholder="Número de la tarjeta"
          maxLength={16}
          className="border p-3 rounded shadow-md focus:outline-none focus:ring-2 focus:ring-lime-400 placeholder-gray-400 text-black"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ""))}
        />
        <input
          type="text"
          placeholder="Fecha de vencimiento (MM/YY)"
          maxLength={5}
          className="border p-3 rounded shadow-md focus:outline-none focus:ring-2 focus:ring-lime-400 placeholder-gray-400 text-black"
          value={expiry}
          onChange={(e) => {
            let val = e.target.value.replace(/[^0-9/]/g, "");
            if (val.length === 2 && !val.includes("/")) {
              val = val + "/";
            }
            setExpiry(val);
          }}
        />
        <input
          type="text"
          placeholder="Código de seguridad"
          maxLength={4}
          className="border p-3 rounded shadow-md focus:outline-none focus:ring-2 focus:ring-lime-400 placeholder-gray-400 text-black"
          value={cvv}
          onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
        />
        <input
          type="text"
          placeholder="Nombre y apellido"
          className="border p-3 rounded shadow-md focus:outline-none focus:ring-2 focus:ring-lime-400 placeholder-gray-400 text-black"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="col-span-2 flex justify-end mt-2">
          <button
            type="button"
            disabled={!isComplete || isLoading}
            onClick={handleSubmit}
            className={`w-1/2 p-3 rounded text-white font-bold transition-colors duration-300 shadow-md
              ${isComplete && !isLoading ? "bg-lime-400 hover:bg-lime-500" : "bg-gray-400 cursor-not-allowed"}`}
          >
            {isLoading ? "Creando..." : "Continuar"}
          </button>
        </div>
      </form>
    </div>
  );
}
