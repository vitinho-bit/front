"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import {
  Calendar,
  MapPin,
  Monitor,
  Trash,
  Facebook,
  Instagram,
  Youtube,
  X
} from "lucide-react";

import { useSearchParams } from "next/navigation";

export default function EventosPage() {
  const searchParams = useSearchParams();
  const search = searchParams.get("search")?.toLowerCase() || "";

  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [eventoSelecionado, setEventoSelecionado] = useState(null);
  const [eventoParaDeletar, setEventoParaDeletar] = useState(null);

  useEffect(() => {
    carregarEventos();
  }, []);

  const carregarEventos = () => {
    axios
      .get("http://localhost:8080/api/v1/evento")
      .then((response) => setEventos(response.data))
      .catch(() => console.log("Erro ao buscar eventos"))
      .finally(() => setLoading(false));
  };

  const confirmarDeletarEvento = (evento) => {
    setEventoParaDeletar(evento);
  };

  const deletarEvento = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/v1/evento/${id}`);
      setEventos((prev) => prev.filter((e) => e.id !== id));
      setEventoParaDeletar(null);
      if (eventoSelecionado?.id === id) setEventoSelecionado(null);
      alert("Evento deletado com sucesso!");
    } catch {
      alert("Erro ao deletar evento.");
    }
  };

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center text-xl text-gray-300">
        Carregando eventos...
      </div>
    );
  }

  const eventosFiltrados = eventos.filter(
    (ev) =>
      ev.nome.toLowerCase().includes(search) ||
      ev.descricao.toLowerCase().includes(search) ||
      ev.local.toLowerCase().includes(search)
  );

  if (eventosFiltrados.length === 0) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center text-xl text-gray-300">
        <p>Nenhum evento encontrado para:</p>
        <strong className="text-indigo-400 mt-1 text-2xl">{search}</strong>
      </div>
    );
  }

  const eventoDestaque = eventosFiltrados[0];
  const miniaturas = eventosFiltrados.slice(1);

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white p-3 flex flex-col">
      <h1 className="text-3xl font-bold mb-4 text-center drop-shadow-lg">
        {search ? `Resultados para: "${search}"` : "Eventos"}
      </h1>

      {/* Evento em Destaque */}
      <div
        onClick={() => setEventoSelecionado(eventoDestaque)}
        className="relative w-full max-w-4xl mx-auto bg-gray-800 bg-opacity-40 backdrop-blur-lg rounded-xl shadow-lg overflow-hidden border border-gray-700 transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] cursor-pointer"
      >
        <img
          src={eventoDestaque.linkImagem || "/placeholder.jpg"}
          className="w-full h-64 object-cover object-center"
        />

        <div className="p-3 space-y-1">
          <h2 className="text-xl font-bold">{eventoDestaque.nome}</h2>
          <p className="text-gray-300 text-sm">{eventoDestaque.descricao}</p>
          <div className="flex flex-wrap gap-2 mt-1 text-sm text-gray-300">
            <span className="flex items-center gap-1">
              <Calendar size={16} />
              {eventoDestaque.dataInicio} - {eventoDestaque.dataFinal}
            </span>

            <span className="flex items-center gap-1">
              <MapPin size={16} />
              {eventoDestaque.local}
            </span>

            {eventoDestaque.linkEvento && (
              <a
                href={eventoDestaque.linkEvento}
                target="_blank"
                className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 transition px-2 py-1 rounded text-white text-sm shadow"
              >
                <Monitor size={16} />
                Acessar
              </a>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              confirmarDeletarEvento(eventoDestaque);
            }}
            className="mt-1 flex items-center gap-1 bg-red-600 hover:bg-red-500 px-2 py-1.5 rounded text-white text-sm shadow"
          >
            <Trash size={16} /> Deletar Evento
          </button>
        </div>
      </div>

      {/* Miniaturas */}
      <div
        className={`grid justify-center gap-3 mt-2 ${
          search
            ? "grid-cols-[repeat(auto-fit,minmax(200px,1fr))]" // responsivo durante pesquisa
            : "grid-cols-[repeat(auto-fill,200px)]"          // layout normal
        }`}
      >
        {miniaturas.map((evento) => (
          <div
            key={evento.id}
            onClick={() => setEventoSelecionado(evento)}
            className="bg-gray-800 bg-opacity-40 backdrop-blur-lg rounded-lg border border-gray-700 shadow-md overflow-hidden hover:shadow-[0_0_10px_rgba(255,255,255,0.15)] hover:scale-[1.01] transition-all max-w-sm mx-auto cursor-pointer"
          >
            <img
              src={evento.linkImagem || "/placeholder.jpg"}
              className="w-full h-40 object-cover object-center"
            />

            <div className="p-2 space-y-1">
              <h3 className="text-md font-semibold">{evento.nome}</h3>
              <p className="text-xs text-gray-400 line-clamp-2">{evento.descricao}</p>

              <div className="flex items-center gap-1 text-gray-400 mt-1 text-xs">
                <Calendar size={14} />
                {evento.dataInicio}
              </div>

              <div className="flex items-center gap-1 text-gray-400 text-xs">
                <MapPin size={14} />
                {evento.local}
              </div>

              {evento.linkEvento && (
                <a
                  href={evento.linkEvento}
                  target="_blank"
                  onClick={(e) => e.stopPropagation()}
                  className="block mt-1 text-center bg-indigo-600 hover:bg-indigo-500 px-2 py-1 rounded text-white text-xs shadow"
                >
                  Ver Evento
                </a>
              )}

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  confirmarDeletarEvento(evento);
                }}
                className="mt-1 flex items-center justify-center gap-1 bg-red-600 hover:bg-red-500 px-2 py-1.5 rounded text-white text-xs shadow transition w-full"
              >
                <Trash size={14} />
                Deletar Evento
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal de confirmação de deleção */}
      {eventoParaDeletar && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 p-4 rounded-xl max-w-sm w-full border border-gray-600 shadow-lg text-center">
            <p className="text-white text-lg mb-4">
              Tem certeza que quer deletar esse evento?
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded"
                onClick={() => deletarEvento(eventoParaDeletar.id)}
              >
                Sim
              </button>
              <button
                className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded"
                onClick={() => setEventoParaDeletar(null)}
              >
                Não
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de visualização de evento */}
      {eventoSelecionado && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 p-4 rounded-xl max-w-lg w-full border border-gray-600 shadow-lg relative">
            <button
              className="absolute top-2 right-2 text-gray-300 hover:text-white"
              onClick={() => setEventoSelecionado(null)}
            >
              <X size={24} />
            </button>

            <img
              src={eventoSelecionado.linkImagem || "/placeholder.jpg"}
              className="w-full h-60 object-cover rounded mb-3"
            />

            <h2 className="text-2xl font-bold mb-2">{eventoSelecionado.nome}</h2>
            <p className="text-gray-300 mb-3">{eventoSelecionado.descricao}</p>

            <p className="flex items-center gap-2 text-gray-400 mb-1">
              <Calendar size={18} /> {eventoSelecionado.dataInicio} - {eventoSelecionado.dataFinal}
            </p>

            <p className="flex items-center gap-2 text-gray-400 mb-3">
              <MapPin size={18} /> {eventoSelecionado.local}
            </p>

            {eventoSelecionado.linkEvento && (
              <a
                href={eventoSelecionado.linkEvento}
                target="_blank"
                className="block bg-indigo-600 hover:bg-indigo-500 w-full text-center py-2 rounded text-white font-semibold shadow"
              >
                Acessar Evento
              </a>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-6 py-3 border-t border-gray-700 text-center">
        <p className="text-gray-400 mb-2 text-sm">Siga-nos nas redes sociais</p>

        <div className="flex justify-center gap-4 text-gray-300">
          <a href="https://facebook.com" target="_blank" className="hover:text-blue-400 transition">
            <Facebook size={22} />
          </a>

          <a href="https://instagram.com" target="_blank" className="hover:text-pink-500 transition">
            <Instagram size={22} />
          </a>

          <a href="https://youtube.com" target="_blank" className="hover:text-red-500 transition">
            <Youtube size={22} />
          </a>
        </div>

        <p className="text-gray-500 text-xs mt-2">
          © {new Date().getFullYear()} Eventos — Todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
}
