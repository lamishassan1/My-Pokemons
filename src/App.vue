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
        class="justify-center pt-10 text-lg"
    />
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import PokemonList from './components/PokemonList.vue'
import VPagination from '@hennge/vue3-pagination'
import '@hennge/vue3-pagination/dist/vue3-pagination.css'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

//if p is not a number (NaN) or positive valid number
// Read page from URL query, default to 1
const page = computed<number>({
  get: () => {
    const p = Number(route.query.page)
    return isNaN(p) || p < 1 ? 1 : p
  },
  set: (newPage: number) => {
    router.push({ query: { ...route.query, page: String(newPage) } })
  }
})

const pageSize = 40
const totalPokemonCount = ref(0)

const totalPages = computed(() =>
  Math.ceil(totalPokemonCount.value / pageSize)
)
</script>
