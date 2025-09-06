export default function Loading() {
  return (
    <div className="min-h-screen bg-black p-6 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-lime-400 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-lime-400 font-medium">Procesando transacción...</p>
      </div>
    </div>
  )
}
