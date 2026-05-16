import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePagamentosStore = defineStore('pagamentos', () => {
  const pagamentos = ref(JSON.parse(localStorage.getItem('pagamentos') || '[]'))

  function salvar() {
    localStorage.setItem('pagamentos', JSON.stringify(pagamentos.value))
  }

  function registrar(pagamento) {
    pagamentos.value.push({ ...pagamento, id: Date.now() })
    salvar()
  }

  function atualizar(id, dados) {
    const index = pagamentos.value.findIndex(p => p.id === id)
    if (index !== -1) pagamentos.value[index] = { ...dados, id }
    salvar()
  }

  function remover(id) {
    pagamentos.value = pagamentos.value.filter(p => p.id !== id)
    salvar()
  }

  return { pagamentos, registrar, atualizar, remover, salvar }
})