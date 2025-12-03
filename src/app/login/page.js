"use client";

import { useState } from "react";
import axios from "axios";
import { Mail, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({ email: "", senha: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiMessage, setApiMessage] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    setApiMessage("");

    try {
      const response = await axios.post(
        "http://localhost:8080/api/v1/auth/login",
        form
      );

      const { token, email, role } = response.data;

      // 👉 Salvar no localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("email", email);
      localStorage.setItem("role", role);

      setApiMessage("Login realizado com sucesso!");

      // 👉 Redirecionar após logar
      setTimeout(() => {
        router.push("/");
      }, 1000);

    } catch (err) {
      console.log("ERRO LOGIN:", err);

      // --> SEMPRE cria uma mensagem
      let finalMessage = "❌ Erro ao realizar login";

      if (err.response) {
        const { status, data } = err.response;

        if (status === 404) finalMessage = "❌ Usuário não cadastrado";
        if (status === 401) finalMessage = "❌ Verifique se seu email/senha estão corretos";

        // Erros específicos
        if (data?.errors) {
          setErrors(data.errors);
        }

        // Mensagem simples da API
        if (data?.message) {
          finalMessage = data.message;
        }
      }

      setApiMessage(finalMessage);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 p-6">

      <form
        onSubmit={handleSubmit}
        className="
          w-full max-w-md
          bg-gray-800 bg-opacity-40 backdrop-blur-xl
          border border-gray-700 shadow-xl
          rounded-2xl p-8
        "
      >
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Login
        </h1>

        {/* Mensagem da API */}
        {apiMessage && (
          <p className="text-green-400 text-center mb-4">{apiMessage}</p>
        )}

        {/* EMAIL */}
        <label className="text-gray-200 font-medium">Email</label>
        <div className="flex items-center bg-gray-900 bg-opacity-40 border border-gray-700 rounded-lg px-3 py-2 mt-1 mb-2">
          <Mail size={18} className="text-gray-400" />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="bg-transparent outline-none text-white w-full ml-2"
            placeholder="Digite seu email"
          />
        </div>
        {errors.email && (
          <p className="text-red-400 text-sm mb-3">{errors.email}</p>
        )}

        {/* SENHA */}
        <label className="text-gray-200 font-medium">Senha</label>
        <div className="flex items-center bg-gray-900 bg-opacity-40 border border-gray-700 rounded-lg px-3 py-2 mt-1 mb-2">
          <Lock size={18} className="text-gray-400" />
          <input
            type="password"
            name="senha"
            value={form.senha}
            onChange={handleChange}
            className="bg-transparent outline-none text-white w-full ml-2"
            placeholder="Digite sua senha"
          />
        </div>
        {errors.senha && (
          <p className="text-red-400 text-sm mb-3">{errors.senha}</p>
        )}

        {/* BOTÃO ENTRAR */}
        <button
          disabled={loading}
          className="
            w-full mt-4 py-2 rounded-lg text-white font-semibold
            bg-indigo-600 hover:bg-indigo-500 transition
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>

        {/* BOTÃO CADASTRO */}
        <Link
          href="/usuario/create"
          className="
            w-full block mt-3 py-2 rounded-lg text-center font-semibold
            bg-green-600 text-white hover:bg-green-500 transition
          "
        >
          Cadastrar-se
        </Link>

        {/* Voltar */}
        <div className="text-center mt-4">
          <Link href="/" className="text-indigo-400 hover:underline">
            Voltar para Home
          </Link>
        </div>
      </form>
    </div>
  );
}
