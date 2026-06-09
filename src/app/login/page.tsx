"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { FaSignInAlt } from "react-icons/fa";
import { api } from "@/src/http/api";

type LoginData = {
  email: string;
  senha: string;
};

export default function LoginPage() {
  const { register, handleSubmit, reset } = useForm<LoginData>();

  const router = useRouter();

  async function realizarLogin(data: LoginData) {
    try {
      const response = await api.post("/auth/login", data);

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      alert("Login realizado com sucesso!");

      reset();

      router.push("/perfil");
    } catch (error) {
      console.error(error);

      alert("Email ou senha inválidos");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form
        onSubmit={handleSubmit(realizarLogin)}
        className="bg-white p-8 rounded-xl shadow-lg w-[400px]"
      >
        <div className="flex justify-center mb-4">
          <FaSignInAlt size={40} />
        </div>

        <h1 className="text-2xl font-bold text-center mb-6">
          Login
        </h1>

        <input
          {...register("email")}
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          {...register("senha")}
          type="password"
          placeholder="Senha"
          className="w-full border p-3 rounded mb-4"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
        >
          Entrar
        </button>

        <p className="mt-4 text-center">
          Ainda não possui conta?
        </p>

        <button
          type="button"
          onClick={() => router.push("/cadastro")}
          className="w-full mt-2 border p-3 rounded"
        >
          Criar Conta
        </button>
      </form>
    </div>
  );
}