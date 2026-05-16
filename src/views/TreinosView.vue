<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Treinos</h1>
      <button @click="mostrarFormulario = true" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
        + Nova ficha de treino
      </button>
    </div>

    <!-- Formulário -->
    <div v-if="mostrarFormulario" class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
      <h2 class="text-lg font-semibold text-gray-700 mb-4">Nova ficha de treino</h2>

      <div class="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label class="text-sm text-gray-500">Aluno</label>
          <select v-model="novaFicha.alunoId" class="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1">
            <option value="">Selecione...</option>
            <option v-for="aluno in alunosStore.alunos" :key="aluno.id" :value="aluno.id">
              {{ aluno.nome }}
            </option>
          </select>
        </div>
        <div>
          <label class="text-sm text-gray-500">Objetivo</label>
          <input v-model="novaFicha.objetivo" type="text" placeholder="Ex: Hipertrofia, Emagrecimento..." class="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1" />
        </div>
      </div>

      <!-- Divisões A, B, C... -->
      <div v-for="(divisao, di) in novaFicha.divisoes" :key="di" class="mb-6 border border-gray-100 rounded-xl p-4">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-3">
            <span class="bg-green-100 text-green-700 font-bold px-3 py-1 rounded-lg">Treino {{ divisao.letra }}</span>
            <input v-model="divisao.nome" type="text" placeholder="Ex: Peito e Ombro" class="border border-gray-200 rounded-lg px-3 py-1 text-sm" />
          </div>
          <button @click="removerDivisao(di)" class="text-red-400 hover:text-red-600 text-xs">Remover divisão</button>
        </div>

        <!-- Tabela de exercícios -->
        <table class="w-full text-sm mb-3">
          <thead>
            <tr class="text-left text-gray-500 border-b border-gray-100">
              <th class="py-2 pr-3">Exercício</th>
              <th class="py-2 pr-3 w-20">Séries</th>
              <th class="py-2 pr-3 w-24">Repetições</th>
              <th class="py-2 pr-3 w-24">Carga (kg)</th>
              <th class="py-2 pr-3 w-24">Descanso</th>
              <th class="py-2 w-10"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(ex, ei) in divisao.exercicios" :key="ei" class="border-b border-gray-50">
              <td class="py-1 pr-3">
                <input v-model="ex.nome" type="text" placeholder="Ex: Supino reto" class="w-full border border-gray-200 rounded px-2 py-1" />
              </td>
              <td class="py-1 pr-3">
                <input v-model="ex.series" type="number" placeholder="4" class="w-full border border-gray-200 rounded px-2 py-1" />
              </td>
              <td class="py-1 pr-3">
                <input v-model="ex.repeticoes" type="text" placeholder="12" class="w-full border border-gray-200 rounded px-2 py-1" />
              </td>
              <td class="py-1 pr-3">
                <input v-model="ex.carga" type="text" placeholder="60" class="w-full border border-gray-200 rounded px-2 py-1" />
              </td>
              <td class="py-1 pr-3">
                <input v-model="ex.descanso" type="text" placeholder="60s" class="w-full border border-gray-200 rounded px-2 py-1" />
              </td>
              <td class="py-1">
                <button @click="removerExercicio(di, ei)" class="text-red-400 hover:text-red-600">✕</button>
              </td>
            </tr>
          </tbody>
        </table>

        <button @click="adicionarExercicio(di)" class="text-green-600 hover:text-green-700 text-sm">
          + Adicionar exercício
        </button>
      </div>

      <div class="flex gap-3 mt-2">
        <button @click="adicionarDivisao" class="border border-green-600 text-green-600 px-4 py-2 rounded-lg hover:bg-green-50 text-sm">
          + Adicionar divisão
        </button>
        <button @click="salvarFicha" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">Salvar ficha</button>
        <button @click="cancelar" class="border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50">Cancelar</button>
      </div>
    </div>

    <!-- Lista de fichas -->
    <div v-if="store.treinos.length === 0" class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center text-gray-400 py-10">
      Nenhuma ficha de treino cadastrada ainda.
    </div>

    <div v-for="ficha in store.treinos" :key="ficha.id" class="bg-white rounded-xl shadow-sm border border-gray-100 mb-4">
      <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100">
  <div>
    <span class="font-semibold text-gray-800">{{ nomeAluno(ficha.alunoId) }}</span>
    <span class="text-gray-400 text-sm ml-3">{{ ficha.objetivo }}</span>
  </div>
  <div class="flex gap-3">
    <button @click="editarFicha(ficha)" class="text-blue-400 hover:text-blue-600 text-xs">Editar</button>
    <button @click="store.remover(ficha.id)" class="text-red-400 hover:text-red-600 text-xs">Excluir ficha</button>
  </div>
</div>

      <div class="p-6 grid grid-cols-1 gap-4">
        <div v-for="(divisao, di) in ficha.divisoes" :key="di">
          <div class="flex items-center gap-2 mb-2">
            <span class="bg-green-100 text-green-700 font-bold px-3 py-1 rounded-lg text-sm">Treino {{ divisao.letra }}</span>
            <span class="text-gray-600 text-sm font-medium">{{ divisao.nome }}</span>
          </div>
          <table class="w-full text-sm">
            <thead>
              <tr class="text-left text-gray-500 border-b border-gray-100">
                <th class="py-2 pr-3">Exercício</th>
                <th class="py-2 pr-3">Séries</th>
                <th class="py-2 pr-3">Repetições</th>
                <th class="py-2 pr-3">Carga</th>
                <th class="py-2">Descanso</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(ex, ei) in divisao.exercicios" :key="ei" class="border-b border-gray-50">
                <td class="py-2 pr-3 font-medium text-gray-800">{{ ex.nome }}</td>
                <td class="py-2 pr-3 text-gray-600">{{ ex.series }}x</td>
                <td class="py-2 pr-3 text-gray-600">{{ ex.repeticoes }}</td>
                <td class="py-2 pr-3 text-gray-600">{{ ex.carga }}kg</td>
                <td class="py-2 text-gray-600">{{ ex.descanso }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTreinosStore } from '../stores/treinos'
import { useAlunosStore } from '../stores/alunos'

const store = useTreinosStore()
const alunosStore = useAlunosStore()
const mostrarFormulario = ref(false)

const letras = ['A', 'B', 'C', 'D', 'E', 'F']

function novaFichaVazia() {
  return {
    alunoId: '',
    objetivo: '',
    divisoes: [
      { letra: 'A', nome: '', exercicios: [exercicioVazio()] }
    ]
  }
}

function exercicioVazio() {
  return { nome: '', series: '', repeticoes: '', carga: '', descanso: '' }
}

const novaFicha = ref(novaFichaVazia())

const fichaEditandoId = ref(null)

function editarFicha(ficha) {
  novaFicha.value = JSON.parse(JSON.stringify(ficha))
  fichaEditandoId.value = ficha.id
  mostrarFormulario.value = true
}

function adicionarDivisao() {
  const proximaLetra = letras[novaFicha.value.divisoes.length]
  if (!proximaLetra) return
  novaFicha.value.divisoes.push({ letra: proximaLetra, nome: '', exercicios: [exercicioVazio()] })
}

function removerDivisao(di) {
  novaFicha.value.divisoes.splice(di, 1)
}

function adicionarExercicio(di) {
  novaFicha.value.divisoes[di].exercicios.push(exercicioVazio())
}

function removerExercicio(di, ei) {
  novaFicha.value.divisoes[di].exercicios.splice(ei, 1)
}

function salvarFicha() {
  if (!novaFicha.value.alunoId) return
  if (fichaEditandoId.value) {
    const index = store.treinos.findIndex(t => t.id === fichaEditandoId.value)
    if (index !== -1) store.treinos[index] = { ...novaFicha.value, id: fichaEditandoId.value }
    store.salvar()
  } else {
    store.cadastrar(novaFicha.value)
  }
  cancelar()
}

function cancelar() {
  novaFicha.value = novaFichaVazia()
  fichaEditandoId.value = null
  mostrarFormulario.value = false
}

function nomeAluno(id) {
  return alunosStore.alunos.find(a => a.id === id)?.nome || 'Desconhecido'
}
</script>