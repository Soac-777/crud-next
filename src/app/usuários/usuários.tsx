"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaEdit, FaTrash, FaUsers } from "react-icons/fa";
import { api } from "@/src/http/api";

type User = {
  id: string;
  name: string;
  email: string;
  course: string;
  semester: number;
  phone: string;
};

export default function UsuariosPage() {
  const [users, setUsers] = useState<User[]>([]);

  const router = useRouter();

  useEffect(() => {
    carregarUsuarios();
  }, []);

  async function carregarUsuarios() {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(response.data);
    } catch (error) {
      console.error(error);
      alert("Erro ao carregar usuários");
    }
  }

  async function excluirUsuario(id: string) {
    const confirmar = confirm(
      "Deseja realmente excluir este usuário?"
    );

    if (!confirmar) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      carregarUsuarios();

      alert("Usuário removido com sucesso!");
    } catch (error) {
      console.error(error);

      alert("Erro ao excluir usuário");
    }
  }

  function editarUsuario(id: string) {
    router.push(`/perfil?id=${id}`);
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-6">

        <div className="flex items-center gap-3 mb-6">
          <FaUsers size={30} />

          <h1 className="text-3xl font-bold">
            Lista de Usuários
          </h1>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full border-collapse">

            <thead>
              <tr className="bg-slate-200">

                <th className="p-3 text-left">
                  Nome
                </th>

                <th className="p-3 text-left">
                  Email
                </th>

                <th className="p-3 text-left">
                  Curso
                </th>

                <th className="p-3 text-left">
                  Semestre
                </th>

                <th className="p-3 text-left">
                  Telefone
                </th>

                <th className="p-3 text-center">
                  Ações
                </th>

              </tr>
            </thead>

            <tbody>

              {users.map((user) => (
                <tr
                  key={user.id}
                  className="border-b hover:bg-slate-50"
                >
                  <td className="p-3">
                    {user.name}
                  </td>

                  <td className="p-3">
                    {user.email}
                  </td>

                  <td className="p-3">
                    {user.course}
                  </td>

                  <td className="p-3">
                    {user.semester}
                  </td>

                  <td className="p-3">
                    {user.phone}
                  </td>

                  <td className="p-3">
                    <div className="flex justify-center gap-3">

                      <button
                        onClick={() =>
                          editarUsuario(user.id)
                        }
                        className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700"
                      >
                        <FaEdit />
                        Editar
                      </button>

                      <button
                        onClick={() =>
                          excluirUsuario(user.id)
                        }
                        className="bg-red-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-red-700"
                      >
                        <FaTrash />
                        Excluir
                      </button>

                    </div>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
}