"use client";

import Link from "next/link";
import { Home, PlusCircle, LogIn } from "lucide-react";


export default function TopBar() {
  return (
    <header
      className="
        fixed top-0 left-0 w-full z-50
        bg-white/10
        backdrop-blur-2xl
        border-b border-white/20
        shadow-[0_8px_20px_rgba(0,0,0,0.3)]
      "
    >
      <div className="w-full px-4 py-3 flex items-center">

        {/* Canto esquerdo */}
        <div className="flex items-center gap-6 mr-auto">
          
          <Link 
            href="/"
            className="flex items-center gap-2 text-white font-bold text-lg hover:text-indigo-400 transition"
          >
            <Home size={18} />
            Gerência de Eventos
          </Link>

          <Link
            href="/evento/create"
            className="flex items-center gap-2 text-white hover:text-indigo-400 transition"
          >
            <PlusCircle size={18} />
            Evento Cadastrar
          </Link>

        </div>

        {/* Canto direito */}
        <div className="ml-auto">
          <Link
            href="/login"
            className="flex items-center gap-2 text-white hover:text-indigo-400 transition"
          >
            <LogIn size={18} />
            Entrar
          </Link>
        </div>

      </div>
    </header>
  );
}
