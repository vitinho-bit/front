"use client";

import Link from "next/link";
import { Home, PlusCircle, LogIn, Search } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TopBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/?search=${query}`);
  }

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-2xl border-b border-white/20 shadow-[0_8px_20px_rgba(0,0,0,0.3)]">
      <div className="w-full px-4 py-3 flex items-center">

        <div className="flex items-center gap-6 mr-auto">
          <Link href="/" className="flex items-center gap-2 text-white font-bold text-lg hover:text-indigo-400 transition">
            <Home size={10} /> Gerência de Eventos
          </Link>

          <Link href="/evento/create" className="flex items-center gap-2 text-white hover:text-indigo-400 transition">
            <PlusCircle size={10} /> Evento Cadastrar
          </Link>

          <form onSubmit={handleSearch}>
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-1.5 backdrop-blur-xl focus-within:ring-2 focus-within:ring-indigo-400/50 transition">
              <Search size={10} className="text-gray-300" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pesquisar evento..."
                className="bg-transparent outline-none text-white placeholder-gray-400 w-40 focus:w-56 transition-all duration-300"
              />
            </div>
          </form>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <Link href="/login" className="flex items-center gap-2 text-white hover:text-indigo-400 transition">
            <LogIn size={14} /> Entrar
          </Link>
        </div>
      </div>
    </header>
  );
}
