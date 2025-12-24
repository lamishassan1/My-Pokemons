<template>
  <div class="border-4 p-2" v-if="pokemonDetails">
    <div>{{ pokemonDetails.name }}</div>
    <div>Weight: {{ pokemonDetails.weight }}</div>
    <img :src="pokemonDetails.imageUrl" alt="" />

    <div class="flex gap-2">
      <span v-for="type in pokemonDetails.types" :key="type">
        {{ type }}
      </span>
    </div>
  </div>
 </template>

<script setup lang="ts">
 import { ref, onMounted } from 'vue'
 import {PokemonListItem, PokemonDetails} from "../types/pokemon";
 import {fetchPokemonDetails} from "../api/pokemon.api";

  //receive prop from pokemonList
 const props = defineProps<{
   pokemon: PokemonListItem
 }>()

const pokemonDetails = ref<PokemonDetails | null>(null)


onMounted(async () => {
  try {
    pokemonDetails.value = await fetchPokemonDetails(props.pokemon.url)
  } catch (error) {
    console.error(error)
  }
})
</script>
