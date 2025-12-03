"use client";

import { useState } from "react";
import axios from "axios";

export default function CreateEventoPage() {
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    tipo: "",
    local: "",
    dataInicio: "",
    dataFinal: "",
    linkEvento: "",
    linkImagem: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState(""); // nova mensagem de sucesso

  const tiposEvento = [
    "CONGRESSO",
    "TREINAMENTO",
    "WORKSHOP",
    "IMERSÃO",
    "REUNIÃO",
    "HACKATON",
    "STARTUP",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const formatDate = (datetimeLocal) => {
    if (!datetimeLocal) return null;
    const date = new Date(datetimeLocal);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${day}/${month}/${year} ${hours}:${minutes}`;
  };

  const verificarConflito = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/v1/evento");
      const eventosExistentes = response.data;

      const inicioNovo = new Date(form.dataInicio);
      const fimNovo = new Date(form.dataFinal);

      for (const evento of eventosExistentes) {
        const inicioExistente = new Date(evento.dataInicio);
        const fimExistente = new Date(evento.dataFinal);

        const conflita =
          (inicioNovo >= inicioExistente && inicioNovo <= fimExistente) ||
          (fimNovo >= inicioExistente && fimNovo <= fimExistente) ||
          (inicioNovo <= inicioExistente && fimNovo >= fimExistente);

        if (conflita) return true;
      }

      return false;
    } catch (error) {
      console.log("Erro ao verificar conflito de datas");
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    setSuccessMessage("");

    // Validação
    const newErrors = {};
    if (!form.nome.trim()) newErrors.nome = "O nome deve ser preenchido";
    if (!form.descricao.trim()) newErrors.descricao = "A descrição deve ser preenchida";
    if (!form.tipo) newErrors.tipo = "O tipo do evento deve ser preenchido";
    if (!form.local.trim()) newErrors.local = "O local deve ser preenchido";
    if (!form.dataInicio) newErrors.dataInicio = "A data de início deve ser preenchida";
    if (!form.dataFinal) newErrors.dataFinal = "A data de término deve ser preenchida";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    const conflito = await verificarConflito();

    if (conflito) {
      alert("❌ Esta data já está ocupada por outro evento!");
      setLoading(false);
      return;
    }

    try {
      await axios.post("http://localhost:8080/api/v1/evento", {
        ...form,
        dataInicio: formatDate(form.dataInicio),
        dataFinal: formatDate(form.dataFinal),
      });

      setSuccessMessage("🎉 Evento cadastrado com sucesso!!");
      setForm({
        nome: "",
        descricao: "",
        tipo: "",
        local: "",
        dataInicio: "",
        dataFinal: "",
        linkEvento: "",
        linkImagem: "",
      });

      // remove a mensagem de sucesso após 4 segundos
      setTimeout(() => setSuccessMessage(""), 4000);

    } catch (error) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else if (error.response?.data?.message) {
        alert(`Erro ao cadastrar evento: ${error.response.data.message}`);
      } else {
        alert("Erro ao cadastrar evento.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex justify-center">
      <div className="w-full max-w-2xl bg-gray-800 bg-opacity-40 backdrop-blur-xl p-8 rounded-2xl border border-gray-700 shadow-xl relative">
        <h1 className="text-3xl font-bold mb-6 text-center">Cadastrar Evento</h1>

        {/* Mensagem de sucesso */}
        {successMessage && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg animate-fadeInOut">
            {successMessage}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Campos do formulário */}
          <div>
            <label className="block font-semibold mb-1">Nome</label>
            <input
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              className="w-full p-3 rounded-md bg-gray-900 bg-opacity-50 border border-gray-600 focus:border-indigo-500 outline-none"
            />
            {errors.nome && <p className="text-red-400 text-sm">{errors.nome}</p>}
          </div>

          <div>
            <label className="block font-semibold mb-1">Descrição</label>
            <textarea
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              className="w-full p-3 rounded-md bg-gray-900 bg-opacity-50 border border-gray-600 h-24 focus:border-indigo-500 outline-none"
            />
            {errors.descricao && <p className="text-red-400 text-sm">{errors.descricao}</p>}
          </div>

          <div>
            <label className="block font-semibold mb-1">Tipo</label>
            <select
              name="tipo"
              value={form.tipo}
              onChange={handleChange}
              className="w-full p-3 rounded-md bg-gray-900 bg-opacity-50 border border-gray-600 focus:border-indigo-500 outline-none"
            >
              <option value="">Selecione...</option>
              {tiposEvento.map((tipo) => (
                <option key={tipo} value={tipo}>{tipo}</option>
              ))}
            </select>
            {errors.tipo && <p className="text-red-400 text-sm">{errors.tipo}</p>}
          </div>

          <div>
            <label className="block font-semibold mb-1">Local</label>
            <input
              type="text"
              name="local"
              value={form.local}
              onChange={handleChange}
              className="w-full p-3 rounded-md bg-gray-900 bg-opacity-50 border border-gray-600 focus:border-indigo-500 outline-none"
            />
            {errors.local && <p className="text-red-400 text-sm">{errors.local}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Data Início</label>
              <input
                type="datetime-local"
                name="dataInicio"
                value={form.dataInicio}
                onChange={handleChange}
                className="w-full p-3 rounded-md bg-gray-900 bg-opacity-50 border border-gray-600 focus:border-indigo-500 outline-none"
              />
              {errors.dataInicio && <p className="text-red-400 text-sm">{errors.dataInicio}</p>}
            </div>

            <div>
              <label className="block font-semibold mb-1">Data Final</label>
              <input
                type="datetime-local"
                name="dataFinal"
                value={form.dataFinal}
                onChange={handleChange}
                className="w-full p-3 rounded-md bg-gray-900 bg-opacity-50 border border-gray-600 focus:border-indigo-500 outline-none"
              />
              {errors.dataFinal && <p className="text-red-400 text-sm">{errors.dataFinal}</p>}
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-1">Link do Evento</label>
            <input
              type="text"
              name="linkEvento"
              value={form.linkEvento}
              onChange={handleChange}
              className="w-full p-3 rounded-md bg-gray-900 bg-opacity-50 border border-gray-600 focus:border-indigo-500 outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Link da Imagem</label>
            <input
              type="text"
              name="linkImagem"
              value={form.linkImagem}
              onChange={handleChange}
              className="w-full p-3 rounded-md bg-gray-900 bg-opacity-50 border border-gray-600 focus:border-indigo-500 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 transition p-3 rounded-xl font-semibold shadow-lg disabled:opacity-50"
          >
            {loading ? "Cadastrando..." : "Cadastrar Evento"}
          </button>
        </form>
      </div>

      <style jsx>{`
        .animate-fadeInOut {
          animation: fadeInOut 4s ease forwards;
        }

        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateY(-20px); }
          10% { opacity: 1; transform: translateY(0); }
          90% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}
