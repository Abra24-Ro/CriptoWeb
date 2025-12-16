import { Loader2 } from "lucide-react";

export const LoadingCrypto = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-4 bg-black/60 backdrop-blur-md border border-yellow-500/20 rounded-2xl px-8 py-6 shadow-xl">
        
        <Loader2
          className="text-yellow-400 animate-spin"
          size={40}
        />

        <p className="text-gray-300 text-sm tracking-wide">
          Cargando cotizaciones del mercado…
        </p>
      </div>
    </div>
  );

};
