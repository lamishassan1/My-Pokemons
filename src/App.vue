
<template>
  <div class="min-h-screen p-6 bg-gray-100">
    <h1 class="text-4xl text-center text-gray-600 font-bold py-12">My Pokemons</h1>

    <!-- Pokémon list -->
    <PokemonList
      :current-page="currentPage"
      :page-size="pageSize"
      @update:totalCount="totalPokemonCount = $event"
     />
  </div>
</template>

<script setup lang="ts">
import Pagination from './components/Pagination.vue';
import PokemonList from './components/PokemonList.vue';

// Reactive state to pass to pagination
import { ref } from 'vue'
const currentPage = ref(1)
const pageSize = 20
const totalPokemonCount = ref(0)

// Handler for when user clicks a page
const handlePageChange = (newPage: number) => {
  currentPage.value = newPage
}
</script>


