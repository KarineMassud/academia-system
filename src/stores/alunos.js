import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAlunosStore = defineStore('alunos', () => {
  const alunos = ref(JSON.parse(localStorage.getItem('alunos') || '[]'))

  function salvar() {
    localStorage.setItem('alunos', JSON.stringify(alunos.value))
  }

  function cadastrar(aluno) {
    alunos.value.push({ ...aluno, id: Date.now() })
    salvar()
  }

  function atualizar(id, dados) {
    const index = alunos.value.findIndex(a => a.id === id)
    if (index !== -1) alunos.value[index] = { ...dados, id }
    salvar()
  }

  function remover(id) {
    alunos.value = alunos.value.filter(a => a.id !== id)
    salvar()
  }

  const total = computed(() => alunos.value.length)

  return { alunos, cadastrar, atualizar, remover, salvar, total }
})