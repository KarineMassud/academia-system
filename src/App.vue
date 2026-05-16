<template>
  <div class="min-h-screen bg-gray-100">
    <nav class="bg-white shadow px-6 py-4 flex items-center gap-6">
      <span class="font-bold text-xl text-green-600">AcademiaSystem</span>
      <RouterLink to="/" class="text-gray-600 hover:text-green-600">Dashboard</RouterLink>
      <RouterLink to="/alunos" class="text-gray-600 hover:text-green-600">Alunos</RouterLink>
      <RouterLink to="/pagamentos" class="text-gray-600 hover:text-green-600">Pagamentos</RouterLink>
      <RouterLink to="/treinos" class="text-gray-600 hover:text-green-600">Treinos</RouterLink>
    </nav>
    <main class="p-6">
      <RouterView />
    </main>
  </div>
</template>