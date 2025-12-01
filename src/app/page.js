"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Calendar, MapPin, Monitor, Trash, Facebook, Instagram, Youtube } from "lucide-react";

export default function EventosPage() {
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);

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

  const deletarEvento = async (id) => {
    const confirmar = confirm("Tem certeza que deseja deletar este evento?");
    if (!confirmar) return;

    try {
      await axios.delete(`http://localhost:8080/api/v1/evento/${id}`);
      setEventos((anterior) => anterior.filter((e) => e.id !== id));
      alert("Evento deletado com sucesso!");
    } catch (error) {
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

  if (eventos.length === 0) {
    return (
      <div className="w-full h-screen flex items-center justify-center text-xl text-gray-300">
        Nenhum evento encontrado.
      </div>
    );
  }

  const eventoDestaque = eventos[0];
  const miniaturas = eventos.slice(1);

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white p-6 flex flex-col">
      <h1 className="text-4xl font-bold mb-8 text-center drop-shadow-lg">
        Eventos
      </h1>

      {/* Evento em Destaque */}
      <div
        className="
          relative w-full max-w-4xl mx-auto
          bg-gray-800 bg-opacity-40 backdrop-blur-lg
          rounded-2xl shadow-xl overflow-hidden border border-gray-700
          transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]
        "
      >
        <img
          src={eventoDestaque.linkImagem || "/placeholder.jpg"}
          className="w-full h-64 object-cover"
        />

        <div className="p-6 space-y-3">
          <h2 className="text-2xl font-bold">{eventoDestaque.nome}</h2>

          <p className="text-gray-300 text-sm">{eventoDestaque.descricao}</p>

          <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <Calendar size={18} />
              {eventoDestaque.dataInicio} - {eventoDestaque.dataFinal}
            </span>

            <span className="flex items-center gap-2">
              <MapPin size={18} />
              {eventoDestaque.local}
            </span>

            {eventoDestaque.linkEvento && (
              <a
                href={eventoDestaque.linkEvento}
                target="_blank"
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition px-4 py-2 rounded-lg text-white shadow-md"
              >
                <Monitor size={18} />
                Acessar
              </a>
            )}
          </div>

          {/* Botão deletar */}
          <button
            onClick={() => deletarEvento(eventoDestaque.id)}
            className="mt-4 flex items-center gap-2 bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg text-white shadow-md transition"
          >
            <Trash size={18} /> Deletar Evento
          </button>
        </div>
      </div>

      {/* Miniaturas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {miniaturas.map((evento) => (
          <div
            key={evento.id}
            className="
              bg-gray-800 bg-opacity-40 backdrop-blur-lg
              rounded-xl border border-gray-700 shadow-lg overflow-hidden
              hover:shadow-[0_0_18px_rgba(255,255,255,0.15)]
              hover:scale-[1.02] transition-all
              max-w-sm mx-auto
            "
          >
            <img
              src={evento.linkImagem || "/placeholder.jpg"}
              className="w-full h-32 object-cover"
            />
            <div className="p-4 space-y-2">
              <h3 className="text-lg font-semibold">{evento.nome}</h3>

              <p className="text-sm text-gray-400 line-clamp-2">
                {evento.descricao}
              </p>

              <div className="flex items-center gap-2 text-gray-400 mt-1 text-sm">
                <Calendar size={16} />
                {evento.dataInicio}
              </div>

              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin size={16} />
                {evento.local}
              </div>

              {evento.linkEvento && (
                <a
                  href={evento.linkEvento}
                  target="_blank"
                  className="block mt-2 text-center bg-indigo-600 hover:bg-indigo-500 px-3 py-2 rounded-lg text-white text-sm shadow"
                >
                  Ver Evento
                </a>
              )}

              <button
                onClick={() => deletarEvento(evento.id)}
                className="mt-3 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 px-3 py-2 rounded-lg text-white text-sm shadow transition w-full"
              >
                <Trash size={16} />
                Deletar Evento
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER DE REDES SOCIAIS */}
      <footer className="mt-20 py-8 border-t border-gray-700 text-center">
        <p className="text-gray-400 mb-4">Siga-nos nas redes sociais</p>

        <div className="flex justify-center gap-6 text-gray-300">
          <a
            href="https://facebook.com"
            target="_blank"
            className="hover:text-blue-400 transition"
          >
            <Facebook size={28} />
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            className="hover:text-pink-500 transition"
          >
            <Instagram size={28} />
          </a>

          <a
            href="https://youtube.com"
            target="_blank"
            className="hover:text-red-500 transition"
          >
            <Youtube size={28} />
          </a>
        </div>

        <p className="text-gray-500 text-sm mt-4">
          © {new Date().getFullYear()} Eventos — Todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
}
