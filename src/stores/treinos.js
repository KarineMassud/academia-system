import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTreinosStore = defineStore('treinos', () => {
  const treinos = ref(JSON.parse(localStorage.getItem('treinos') || '[]'))

  function salvar() {
    localStorage.setItem('treinos', JSON.stringify(treinos.value))
  }

  function cadastrar(treino) {
    treinos.value.push({ ...treino, id: Date.now() })
    salvar()
  }

  function remover(id) {
    treinos.value = treinos.value.filter(t => t.id !== id)
    salvar()
  }

  return { treinos, cadastrar, remover, salvar }
})