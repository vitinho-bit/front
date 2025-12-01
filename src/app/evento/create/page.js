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
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Converte datetime-local (YYYY-MM-DDTHH:mm) -> dd/MM/yyyy HH:mm
  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return null;
    const dia = String(date.getDate()).padStart(2, "0");
    const mes = String(date.getMonth() + 1).padStart(2, "0");
    const ano = date.getFullYear();
    const horas = String(date.getHours()).padStart(2, "0");
    const minutos = String(date.getMinutes()).padStart(2, "0");
    return `${dia}/${mes}/${ano} ${horas}:${minutos}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    // Validação básica no front para evitar 400 por campos obrigatórios
    const frontErrors = {};
    if (!form.nome.trim()) frontErrors.nome = "O nome é obrigatório";
    if (!form.descricao.trim()) frontErrors.descricao = "A descrição é obrigatória";
    if (!form.tipo) frontErrors.tipo = "O tipo é obrigatório";
    if (!form.local.trim()) frontErrors.local = "O local é obrigatório";
    if (!form.dataInicio) frontErrors.dataInicio = "A data de início é obrigatória";
    if (!form.dataFinal) frontErrors.dataFinal = "A data de término é obrigatória";

    if (Object.keys(frontErrors).length) {
      setErrors(frontErrors);
      setLoading(false);
      return;
    }

    const formattedInicio = formatDate(form.dataInicio);
    const formattedFinal = formatDate(form.dataFinal);

    if (!formattedInicio || !formattedFinal) {
      setErrors({
        dataInicio: formattedInicio ? undefined : "Formato de data inválido",
        dataFinal: formattedFinal ? undefined : "Formato de data inválido",
      });
      setLoading(false);
      return;
    }

    try {
      const payload = {
        nome: form.nome,
        descricao: form.descricao,
        tipo: form.tipo, // enum as string, backend maps to EventoEnum
        local: form.local,
        dataInicio: formattedInicio,
        dataFinal: formattedFinal,
        linkEvento: form.linkEvento || null,
        linkImagem: form.linkImagem || null,
      };

      await axios.post("http://localhost:8080/api/v1/evento", payload);

      alert("Evento cadastrado com sucesso!");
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
    } catch (error) {
      console.error(error);
      // Backend validation structure: { status:400, message:"Erro de validação", errors: { campo: "msg" } }
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else if (error.response?.data?.message) {
        // mensagem geral do backend
        alert(error.response.data.message);
      } else {
        alert("Erro ao cadastrar evento.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex justify-center">
      <div className="w-full max-w-2xl bg-gray-800 bg-opacity-40 backdrop-blur-xl p-8 rounded-2xl border border-gray-700 shadow-xl">
        <h1 className="text-3xl font-bold mb-6 text-center">Cadastrar Evento</h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Nome */}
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

          {/* Descrição */}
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

          {/* Tipo */}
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
                <option key={tipo} value={tipo}>
                  {tipo}
                </option>
              ))}
            </select>
            {errors.tipo && <p className="text-red-400 text-sm">{errors.tipo}</p>}
          </div>

          {/* Local */}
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

          {/* Datas */}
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

          {/* Link do Evento */}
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

          {/* Link da Imagem */}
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

          {/* Botão */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 transition p-3 rounded-xl font-semibold shadow-lg disabled:opacity-50"
          >
            {loading ? "Cadastrando..." : "Cadastrar Evento"}
          </button>
        </form>
      </div>
    </div>
  );
}
