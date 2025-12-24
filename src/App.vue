<template>
  <div class="min-h-screen p-6 bg-gray-100">
    <h1 class="text-4xl text-center text-gray-600 font-bold py-12">
      My Pokemons
    </h1>

    <PokemonList
        :current-page="page"
        :page-size="pageSize"
        @update:totalCount="totalPokemonCount = $event"
    />

    <v-pagination
        v-model="page"
        :pages="totalPages"
        :range-size="1"
        active-color="#FF0000"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import PokemonList from './components/PokemonList.vue'
import VPagination from '@hennge/vue3-pagination'
import '@hennge/vue3-pagination/dist/vue3-pagination.css'

export default defineComponent({
  components: {
    PokemonList,
    VPagination
  },

  data() {
    return {
      page: 1,
      pageSize: 40,
      totalPokemonCount: 0
    }
  },

  computed: {
    totalPages(): number {
      return Math.ceil(this.totalPokemonCount / this.pageSize)
    }
  }
})
</script>
