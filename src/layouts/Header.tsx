import { Coins } from "lucide-react";

export const Header = () => {
  return (
    <header className="w-full py-4 px-6 bg-black/40 backdrop-blur-md border-b border-yellow-500/20 shadow-lg">
      <div className="max-w-6xl mx-auto flex items-center justify-center">
        {/* Left: Logo + Title */}
        <div className="flex items-center gap-3">
          <Coins className="text-yellow-400" size={32} />
          <h1 className="text-xl font-semibold text-gray-200 tracking-wide">
            CryptoCotizador
          </h1>
        </div>
      </div>
    </header>
  );
};
