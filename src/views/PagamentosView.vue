<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Pagamentos</h1>
      <button @click="abrirFormulario()" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
        + Registrar pagamento
      </button>
    </div>

    <!-- Formulário -->
    <div v-if="mostrarFormulario" class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
      <h2 class="text-lg font-semibold text-gray-700 mb-4">{{ editandoId ? 'Editar pagamento' : 'Registrar pagamento' }}</h2>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="text-sm text-gray-500">Aluno</label>
          <select v-model="form.alunoId" class="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1">
            <option value="">Selecione...</option>
            <option v-for="aluno in alunosStore.alunos" :key="aluno.id" :value="aluno.id">
              {{ aluno.nome }}
            </option>
          </select>
        </div>
        <div>
          <label class="text-sm text-gray-500">Valor (R$)</label>
          <input v-model="form.valor" type="number" class="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1" />
        </div>
        <div>
          <label class="text-sm text-gray-500">Data do pagamento</label>
          <input v-model="form.data" type="date" class="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1" />
        </div>
        <div>
          <label class="text-sm text-gray-500">Status</label>
          <select v-model="form.status" class="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1">
            <option value="pago">Pago</option>
            <option value="pendente">Pendente</option>
            <option value="atrasado">Atrasado</option>
          </select>
        </div>
      </div>
      <div class="flex gap-3 mt-4">
        <button @click="salvar" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">Salvar</button>
        <button @click="cancelar" class="border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50">Cancelar</button>
      </div>
    </div>

    <!-- Lista -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100">
      <div v-if="store.pagamentos.length === 0" class="text-center text-gray-400 py-10">
        Nenhum pagamento registrado ainda.
      </div>
      <table v-else class="w-full text-sm">
        <thead class="border-b border-gray-100">
          <tr class="text-left text-gray-500">
            <th class="px-6 py-3">Aluno</th>
            <th class="px-6 py-3">Valor</th>
            <th class="px-6 py-3">Data</th>
            <th class="px-6 py-3">Status</th>
            <th class="px-6 py-3">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in store.pagamentos" :key="p.id" class="border-b border-gray-50 hover:bg-gray-50">
            <td class="px-6 py-3 font-medium text-gray-800">{{ nomeAluno(p.alunoId) }}</td>
            <td class="px-6 py-3 text-gray-600">R$ {{ p.valor }}</td>
            <td class="px-6 py-3 text-gray-600">{{ p.data }}</td>
            <td class="px-6 py-3">
              <span :class="{
                'bg-green-100 text-green-700': p.status === 'pago',
                'bg-yellow-100 text-yellow-700': p.status === 'pendente',
                'bg-red-100 text-red-700': p.status === 'atrasado',
              }" class="text-xs px-2 py-1 rounded-full">
                {{ p.status }}
              </span>
            </td>
            <td class="px-6 py-3 flex gap-3">
              <button @click="abrirFormulario(p)" class="text-blue-400 hover:text-blue-600 text-xs">Editar</button>
              <button @click="store.remover(p.id)" class="text-red-400 hover:text-red-600 text-xs">Excluir</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { usePagamentosStore } from '../stores/pagamentos'
import { useAlunosStore } from '../stores/alunos'

const store = usePagamentosStore()
const alunosStore = useAlunosStore()
const mostrarFormulario = ref(false)
const editandoId = ref(null)
const form = ref({ alunoId: '', valor: '', data: '', status: 'pago' })

function abrirFormulario(pagamento = null) {
  if (pagamento) {
    form.value = { ...pagamento }
    editandoId.value = pagamento.id
  } else {
    form.value = { alunoId: '', valor: '', data: '', status: 'pago' }
    editandoId.value = null
  }
  mostrarFormulario.value = true
}

function salvar() {
  if (!form.value.alunoId || !form.value.valor) return
  if (editandoId.value) {
    store.atualizar(editandoId.value, form.value)
  } else {
    store.registrar(form.value)
  }
  cancelar()
}

function cancelar() {
  form.value = { alunoId: '', valor: '', data: '', status: 'pago' }
  editandoId.value = null
  mostrarFormulario.value = false
}

function nomeAluno(id) {
  return alunosStore.alunos.find(a => a.id === id)?.nome || 'Desconhecido'
}
</script>