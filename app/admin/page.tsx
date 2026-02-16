'use client'

import { useState } from 'react'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'courses' | 'lessons' | 'users'>('courses')

  return (
    <div className="py-8">
      <h1 className="text-4xl font-bold mb-8">Panel de Administración</h1>

      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-6 py-3 font-medium transition ${
              activeTab === 'courses'
                ? 'border-b-2 border-primary-600 text-primary-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Cursos
          </button>
          <button
            onClick={() => setActiveTab('lessons')}
            className={`px-6 py-3 font-medium transition ${
              activeTab === 'lessons'
                ? 'border-b-2 border-primary-600 text-primary-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Lecciones
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-3 font-medium transition ${
              activeTab === 'users'
                ? 'border-b-2 border-primary-600 text-primary-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Usuarios
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'courses' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Gestión de Cursos</h2>
                <button className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition">
                  + Nuevo Curso
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Título
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Precio
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Lecciones
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="px-4 py-3 text-sm">React Avanzado</td>
                      <td className="px-4 py-3 text-sm">$99</td>
                      <td className="px-4 py-3 text-sm">8</td>
                      <td className="px-4 py-3 text-sm">
                        <button className="text-primary-600 hover:underline mr-3">
                          Editar
                        </button>
                        <button className="text-red-600 hover:underline">
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'lessons' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Gestión de Lecciones</h2>
                <button className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition">
                  + Nueva Lección
                </button>
              </div>

              <div className="text-gray-500">
                Selecciona un curso para ver sus lecciones
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Gestión de Usuarios</h2>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Nombre
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Email
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Suscripción
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Progreso
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="px-4 py-3 text-sm">Juan Pérez</td>
                      <td className="px-4 py-3 text-sm">juan@example.com</td>
                      <td className="px-4 py-3 text-sm">
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                          Premium
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">65%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
