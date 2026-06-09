"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter, useSearchParams } from "next/navigation";
import { FaUserEdit, FaTrash } from "react-icons/fa";
import { api } from "@/src/http/api";

type UserForm = {
  name: string;
  email: string;
  password: string;
  course: string;
  semester: number;
  phone: string;
};

export default function PerfilPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const userId = searchParams?.get('id');

  const {
    register,
    handleSubmit,
    reset,
  } = useForm<UserForm>();


  useEffect(() => {
    carregarUsuario();
  }, []);

  async function carregarUsuario() {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get(
        `/users/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      reset(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function atualizarUsuario(
    data: UserForm
  ) {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/users/${userId}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Usuário atualizado com sucesso!");
    } catch (error) {
      console.error(error);

      alert("Erro ao atualizar usuário");
    }
  }

  async function excluirUsuario() {
    const confirmar = confirm(
      "Deseja realmente excluir sua conta?"
    );

    if (!confirmar) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(
        `/users/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      localStorage.clear();

      alert("Conta excluída.");

      router.push("/cadastro");
    } catch (error) {
      console.error(error);

      alert("Erro ao excluir usuário");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 py-10">
      <form
        onSubmit={handleSubmit(atualizarUsuario)}
        className="bg-white p-8 rounded-xl shadow-lg w-[500px]"
      >
        <div className="flex justify-center mb-4">
          <FaUserEdit size={40} />
        </div>

        <h1 className="text-2xl font-bold text-center mb-6">
          Perfil do Usuário
        </h1>

        <input
          {...register("name")}
          placeholder="Nome"
          className="w-full border p-3 rounded mb-3"
        />

        <input
          {...register("email")}
          placeholder="Email"
          className="w-full border p-3 rounded mb-3"
        />

        <input
          {...register("password")}
          type="password"
          placeholder="Senha"
          className="w-full border p-3 rounded mb-3"
        />

        <input
          {...register("course")}
          placeholder="Curso"
          className="w-full border p-3 rounded mb-3"
        />

        <input
          {...register("semester")}
          type="number"
          placeholder="Semestre"
          className="w-full border p-3 rounded mb-3"
        />

        <input
          {...register("phone")}
          placeholder="Telefone"
          className="w-full border p-3 rounded mb-5"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
        >
          Atualizar Dados
        </button>

        <button
          type="button"
          onClick={excluirUsuario}
          className="w-full mt-4 bg-red-600 text-white p-3 rounded hover:bg-red-700 flex justify-center items-center gap-2"
        >
          <FaTrash />
          Excluir Conta
        </button>
      </form>
    </div>
  );
}