<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

    <div class="grid grid-cols-4 gap-4 mb-8">
      <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <p class="text-sm text-gray-500">Total de alunos</p>
        <p class="text-3xl font-bold text-green-600 mt-1">{{ alunosStore.total }}</p>
      </div>
      <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <p class="text-sm text-gray-500">Pagamentos em dia</p>
        <p class="text-3xl font-bold text-blue-600 mt-1">{{ pagamentosEmDia }}</p>
      </div>
      <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <p class="text-sm text-gray-500">Pendentes</p>
        <p class="text-3xl font-bold text-yellow-500 mt-1">{{ pagamentosPendentes }}</p>
      </div>
      <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <p class="text-sm text-gray-500">Atrasados</p>
        <p class="text-3xl font-bold text-red-500 mt-1">{{ pagamentosAtrasados }}</p>
      </div>
    </div>

    <!-- Últimos alunos -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
      <div class="px-6 py-4 border-b border-gray-100">
        <h2 class="font-semibold text-gray-700">Últimos alunos cadastrados</h2>
      </div>
      <div v-if="alunosStore.alunos.length === 0" class="text-center text-gray-400 py-8">
        Nenhum aluno cadastrado ainda.
      </div>
      <table v-else class="w-full text-sm">
        <thead class="border-b border-gray-100">
          <tr class="text-left text-gray-500">
            <th class="px-6 py-3">Nome</th>
            <th class="px-6 py-3">Email</th>
            <th class="px-6 py-3">Vencimento</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="aluno in ultimosAlunos" :key="aluno.id" class="border-b border-gray-50 hover:bg-gray-50">
            <td class="px-6 py-3 font-medium text-gray-800">{{ aluno.nome }}</td>
            <td class="px-6 py-3 text-gray-600">{{ aluno.email }}</td>
            <td class="px-6 py-3 text-gray-600">{{ aluno.vencimento }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Últimos pagamentos -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100">
      <div class="px-6 py-4 border-b border-gray-100">
        <h2 class="font-semibold text-gray-700">Últimos pagamentos</h2>
      </div>
      <div v-if="pagamentosStore.pagamentos.length === 0" class="text-center text-gray-400 py-8">
        Nenhum pagamento registrado ainda.
      </div>
      <table v-else class="w-full text-sm">
        <thead class="border-b border-gray-100">
          <tr class="text-left text-gray-500">
            <th class="px-6 py-3">Aluno</th>
            <th class="px-6 py-3">Valor</th>
            <th class="px-6 py-3">Data</th>
            <th class="px-6 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in ultimosPagamentos" :key="p.id" class="border-b border-gray-50 hover:bg-gray-50">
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
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAlunosStore } from '../stores/alunos'
import { usePagamentosStore } from '../stores/pagamentos'

const alunosStore = useAlunosStore()
const pagamentosStore = usePagamentosStore()

const pagamentosEmDia = computed(() =>
  pagamentosStore.pagamentos.filter(p => p.status === 'pago').length
)
const pagamentosPendentes = computed(() =>
  pagamentosStore.pagamentos.filter(p => p.status === 'pendente').length
)
const pagamentosAtrasados = computed(() =>
  pagamentosStore.pagamentos.filter(p => p.status === 'atrasado').length
)

const ultimosAlunos = computed(() =>
  [...alunosStore.alunos].slice(-5).reverse()
)
const ultimosPagamentos = computed(() =>
  [...pagamentosStore.pagamentos].slice(-5).reverse()
)

function nomeAluno(id) {
  return alunosStore.alunos.find(a => a.id === id)?.nome || 'Desconhecido'
}
</script>