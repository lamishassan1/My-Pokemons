<template>
  <!-- Loading -->
  <p v-if="loading" class="text-center mt-6 text-gray-500">
    Loading pokémons...
  </p>

  <!-- Empty state -->
  <p
      v-else-if="pokemonResponse && pokemonResponse.results.length === 0"
      class="text-center mt-6 text-gray-500"
  >
    No pokémons to display.
  </p>

  <!-- List -->
  <div
      v-else-if="pokemonResponse"
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
  >
    <PokemonCard
        v-for="pokemon in pokemonResponse.results"
        :key="pokemon.name"
        :pokemon="pokemon"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import PokemonCard from './PokemonCard.vue'
import type {PokemonListResponse } from '../types/pokemon'


/**
 * Props
 */
const props = defineProps<{
  currentPage: number
  pageSize: number
}>()

/**
 * Emits
 */
const emit = defineEmits<{
  (e: 'update:totalCount', value: number): void
}>()

/**
 * State
 */
const pokemonResponse = ref<PokemonListResponse | null>(null)
const loading = ref(false)

/**
 * Fetch function
 */
const fetchPokemons = async () => {
  loading.value = true

  const offset = (props.currentPage - 1) * props.pageSize

  try {
    const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${props.pageSize}&offset=${offset}`
    )
    const data: PokemonListResponse = await response.json()
    console.log(data.results);

    pokemonResponse.value = data
    console.log(data);
    emit('update:totalCount', data.count)
  } catch (error) {
    console.error('Failed to fetch pokemons', error)
  } finally {
    loading.value = false
  }
}

/**
 * Watch page changes
 */
watch(
    () => props.currentPage,
    fetchPokemons,
    { immediate: true }
)
</script>
