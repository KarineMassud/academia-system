<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Alunos</h1>
      <button @click="abrirFormulario()" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
        + Novo aluno
      </button>
    </div>

    <!-- Formulário -->
    <div v-if="mostrarFormulario" class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
      <h2 class="text-lg font-semibold text-gray-700 mb-4">{{ editandoId ? 'Editar aluno' : 'Cadastrar aluno' }}</h2>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="text-sm text-gray-500">Nome completo</label>
          <input v-model="form.nome" type="text" class="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1" />
        </div>
        <div>
          <label class="text-sm text-gray-500">Telefone</label>
          <input v-model="form.telefone" type="text" class="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1" />
        </div>
        <div>
          <label class="text-sm text-gray-500">Email</label>
          <input v-model="form.email" type="email" class="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1" />
        </div>
        <div>
          <label class="text-sm text-gray-500">Data de vencimento</label>
          <input v-model="form.vencimento" type="date" class="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1" />
        </div>
      </div>
      <div class="flex gap-3 mt-4">
        <button @click="salvar" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">Salvar</button>
        <button @click="cancelar" class="border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50">Cancelar</button>
      </div>
    </div>

    <!-- Lista -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100">
      <div v-if="store.alunos.length === 0" class="text-center text-gray-400 py-10">
        Nenhum aluno cadastrado ainda.
      </div>
      <table v-else class="w-full text-sm">
        <thead class="border-b border-gray-100">
          <tr class="text-left text-gray-500">
            <th class="px-6 py-3">Nome</th>
            <th class="px-6 py-3">Telefone</th>
            <th class="px-6 py-3">Email</th>
            <th class="px-6 py-3">Vencimento</th>
            <th class="px-6 py-3">Status</th>
            <th class="px-6 py-3">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="aluno in store.alunos" :key="aluno.id" class="border-b border-gray-50 hover:bg-gray-50">
            <td class="px-6 py-3 font-medium text-gray-800">{{ aluno.nome }}</td>
            <td class="px-6 py-3 text-gray-600">{{ aluno.telefone }}</td>
            <td class="px-6 py-3 text-gray-600">{{ aluno.email }}</td>
            <td class="px-6 py-3 text-gray-600">{{ aluno.vencimento }}</td>
            <td class="px-6 py-3">
              <span class="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">Ativo</span>
            </td>
            <td class="px-6 py-3 flex gap-3">
              <button @click="abrirFormulario(aluno)" class="text-blue-400 hover:text-blue-600 text-xs">Editar</button>
              <button @click="store.remover(aluno.id)" class="text-red-400 hover:text-red-600 text-xs">Excluir</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAlunosStore } from '../stores/alunos'

const store = useAlunosStore()
const mostrarFormulario = ref(false)
const editandoId = ref(null)
const form = ref({ nome: '', telefone: '', email: '', vencimento: '' })

function abrirFormulario(aluno = null) {
  if (aluno) {
    form.value = { ...aluno }
    editandoId.value = aluno.id
  } else {
    form.value = { nome: '', telefone: '', email: '', vencimento: '' }
    editandoId.value = null
  }
  mostrarFormulario.value = true
}

function salvar() {
  if (!form.value.nome) return
  if (editandoId.value) {
    store.atualizar(editandoId.value, form.value)
  } else {
    store.cadastrar(form.value)
  }
  cancelar()
}

function cancelar() {
  form.value = { nome: '', telefone: '', email: '', vencimento: '' }
  editandoId.value = null
  mostrarFormulario.value = false
}
</script>