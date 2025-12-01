"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Calendar, MapPin, Monitor } from "lucide-react";

export default function EventosPage() {
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/v1/evento")
      .then((response) => {
        setEventos(response.data);
      })
      .catch(() => console.log("Erro ao buscar eventos"))
      .finally(() => setLoading(false));
  }, []);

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
    <div className="pt-24 min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white p-6">
      {/* ↑↑↑ ADICIONADO pt-24 AQUI */}

      <h1 className="text-4xl font-bold mb-8 text-center drop-shadow-lg">
        Eventos
      </h1>

      {/* Evento em Destaque */}
      <div
        className="relative w-full max-w-5xl mx-auto bg-gray-800 bg-opacity-40 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-gray-700
          hover:shadow-[0_0_25px_rgba(255,255,255,0.15)] transition-all duration-300"
      >
        <img
          src={eventoDestaque.linkImagem || "/placeholder.jpg"}
          className="w-full h-80 object-cover opacity-90"
        />

        <div className="p-6 space-y-3">
          <h2 className="text-3xl font-bold">{eventoDestaque.nome}</h2>

          <p className="text-gray-300">{eventoDestaque.descricao}</p>

          <div className="flex flex-wrap gap-4 mt-4">
            <span className="flex items-center gap-2 text-gray-300">
              <Calendar size={18} />
              {eventoDestaque.dataInicio} - {eventoDestaque.dataFinal}
            </span>

            <span className="flex items-center gap-2 text-gray-300">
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
        </div>
      </div>

      {/* Miniaturas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {miniaturas.map((evento) => (
          <div
            key={evento.id}
            className="bg-gray-800 bg-opacity-40 backdrop-blur-lg rounded-xl border border-gray-700 shadow-lg overflow-hidden 
              hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:scale-[1.02] transition-all"
          >
            <img
              src={evento.linkImagem || "/placeholder.jpg"}
              className="w-full h-36 object-cover"
            />
            <div className="p-4 space-y-2">
              <h3 className="text-lg font-semibold">{evento.nome}</h3>

              <p className="text-sm text-gray-400 line-clamp-3">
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
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
