"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { FaUserPlus } from "react-icons/fa";
import { api } from "@/src/http/api";

type FormData = {
  name: string;
  email: string;
  password: string;
  phone: string;
  semester: number;
};

export default function CadastroPage() {
  const { register, handleSubmit, reset } =
    useForm<FormData>();

  const router = useRouter();

  async function cadastrarUsuario(data: FormData) {
    try {
      await api.post("/users", data);

      alert("Usuário cadastrado com sucesso!");

      reset();

      router.push("/login");
    } catch (error) {
      console.error(error);

      alert("Erro ao cadastrar usuário");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form
        onSubmit={handleSubmit(cadastrarUsuario)}
        className="bg-white p-8 rounded-xl shadow-lg w-[450px]"
      >
        <div className="flex justify-center mb-4">
          <FaUserPlus size={40} />
        </div>

        <h1 className="text-2xl font-bold text-center mb-6">
          Cadastro de Usuário
        </h1>

        <input
          {...register("name")}
          placeholder="Nome"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          {...register("email")}
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          {...register("password")}
          type="password"
          placeholder="Senha"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          {...register("phone")}
          placeholder="Telefone"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          {...register("semester", {
            valueAsNumber: true,
          })}
          type="number"
          placeholder="Semestre"
          className="w-full border p-3 rounded mb-4"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
        >
          Cadastrar
        </button>

        <p className="mt-4 text-center">
          Já possui conta?
        </p>

        <button
          type="button"
          onClick={() => router.push("/login")}
          className="w-full mt-2 border p-3 rounded"
        >
          Ir para Login
        </button>
      </form>
    </div>
  );
}