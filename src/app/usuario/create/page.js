"use client";

import { useState } from "react";
import axios from "axios";
import { Mail, Lock, User, IdCard, Phone, Calendar } from "lucide-react";
import Link from "next/link";

export default function CreateUserPage() {
  const [form, setForm] = useState({
    email: "",
    senha: "",
    nome: "",
    cpf: "",
    telefone: "",
    tipo: "",
    dataNascimento: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState(""); // nova mensagem de sucesso

  const usuarioTipos = ["CLIENTE", "ORGANIZADOR", "ADMINISTRADOR"];

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setErrors({ ...errors, [e.target.name]: "" }); // limpa erro ao digitar
  }

  function validarCampos() {
    const novosErros = {};
    if (!form.email) novosErros.email = "O email é obrigatório";
    if (!form.senha) novosErros.senha = "A senha é obrigatória";
    if (!form.nome) novosErros.nome = "O nome é obrigatório";
    if (!form.cpf) novosErros.cpf = "O CPF é obrigatório";
    if (!form.telefone) novosErros.telefone = "O telefone é obrigatório";
    if (!form.tipo) novosErros.tipo = "O tipo de usuário é obrigatório";
    if (!form.dataNascimento) novosErros.dataNascimento = "A data de nascimento é obrigatória";
    return novosErros;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrors({});
    setSuccessMessage("");

    const erros = validarCampos();
    if (Object.keys(erros).length > 0) {
      setErrors(erros);
      return;
    }

    setLoading(true);

    try {
      await axios.post("http://localhost:8080/api/v1/usuario", form);
      setSuccessMessage("🎉 Usuário cadastrado com sucesso!!");
      setForm({
        email: "",
        senha: "",
        nome: "",
        cpf: "",
        telefone: "",
        tipo: "",
        dataNascimento: "",
      });

      // remove a mensagem após 4 segundos
      setTimeout(() => setSuccessMessage(""), 4000);
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 p-6">
      <div className="w-full max-w-md relative">
        {/* Mensagem de sucesso */}
        {successMessage && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg animate-fadeInOut z-10">
            {successMessage}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="w-full bg-gray-800 bg-opacity-40 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-gray-700"
        >
          <h1 className="text-3xl font-bold text-center mb-6 text-white">
            Criar Conta
          </h1>

          {/* EMAIL */}
          <label className="text-gray-200 font-medium">Email</label>
          <div className="flex items-center bg-gray-900 bg-opacity-40 border border-gray-700 rounded-lg px-3 py-2 mt-1 mb-2">
            <Mail size={18} className="text-gray-400" />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Digite seu email"
              className="bg-transparent outline-none text-white ml-2 w-full"
            />
          </div>
          {errors.email && <p className="text-red-400 text-sm mb-3">{errors.email}</p>}

          {/* SENHA */}
          <label className="text-gray-200 font-medium">Senha</label>
          <div className="flex items-center bg-gray-900 bg-opacity-40 border border-gray-700 rounded-lg px-3 py-2 mt-1 mb-2">
            <Lock size={18} className="text-gray-400" />
            <input
              type="password"
              name="senha"
              value={form.senha}
              onChange={handleChange}
              placeholder="Digite sua senha"
              className="bg-transparent outline-none text-white ml-2 w-full"
            />
          </div>
          {errors.senha && <p className="text-red-400 text-sm mb-3">{errors.senha}</p>}

          {/* NOME */}
          <label className="text-gray-200 font-medium">Nome</label>
          <div className="flex items-center bg-gray-900 bg-opacity-40 border border-gray-700 rounded-lg px-3 py-2 mt-1 mb-2">
            <User size={18} className="text-gray-400" />
            <input
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Digite seu nome completo"
              className="bg-transparent outline-none text-white ml-2 w-full"
            />
          </div>
          {errors.nome && <p className="text-red-400 text-sm mb-3">{errors.nome}</p>}

          {/* CPF */}
          <label className="text-gray-200 font-medium">CPF</label>
          <div className="flex items-center bg-gray-900 bg-opacity-40 border border-gray-700 rounded-lg px-3 py-2 mt-1 mb-2">
            <IdCard size={18} className="text-gray-400" />
            <input
              type="text"
              name="cpf"
              value={form.cpf}
              onChange={handleChange}
              placeholder="Digite seu CPF"
              className="bg-transparent outline-none text-white ml-2 w-full"
            />
          </div>
          {errors.cpf && <p className="text-red-400 text-sm mb-3">{errors.cpf}</p>}

          {/* TELEFONE */}
          <label className="text-gray-200 font-medium">Telefone</label>
          <div className="flex items-center bg-gray-900 bg-opacity-40 border border-gray-700 rounded-lg px-3 py-2 mt-1 mb-2">
            <Phone size={18} className="text-gray-400" />
            <input
              type="text"
              name="telefone"
              value={form.telefone}
              onChange={handleChange}
              placeholder="Digite seu telefone"
              className="bg-transparent outline-none text-white ml-2 w-full"
            />
          </div>
          {errors.telefone && <p className="text-red-400 text-sm mb-3">{errors.telefone}</p>}

          {/* TIPO DO USUÁRIO */}
          <label className="text-gray-200 font-medium">Tipo de Usuário</label>
          <select
            name="tipo"
            value={form.tipo}
            onChange={handleChange}
            className="w-full mt-1 mb-3 p-2 rounded-lg bg-gray-900 bg-opacity-40 border border-gray-700 text-white outline-none"
          >
            <option value="">Selecione...</option>
            {usuarioTipos.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.tipo && <p className="text-red-400 text-sm mb-3">{errors.tipo}</p>}

          {/* DATA DE NASCIMENTO */}
          <label className="text-gray-200 font-medium">Data de Nascimento</label>
          <div className="flex items-center bg-gray-900 bg-opacity-40 border border-gray-700 rounded-lg px-3 py-2 mt-1 mb-2">
            <Calendar size={18} className="text-gray-400" />
            <input
              type="date"
              name="dataNascimento"
              value={form.dataNascimento}
              onChange={handleChange}
              className="bg-transparent outline-none text-white ml-2 w-full"
            />
          </div>
          {errors.dataNascimento && <p className="text-red-400 text-sm mb-3">{errors.dataNascimento}</p>}

          {/* BOTÃO */}
          <button
            disabled={loading}
            className="w-full mt-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition disabled:opacity-50"
          >
            {loading ? "Cadastrando..." : "Cadastrar Usuário"}
          </button>

          {/* VOLTAR */}
          <div className="text-center mt-4">
            <Link href="/login" className="text-indigo-400 hover:underline">
              Já tem conta? Fazer login
            </Link>
          </div>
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
