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
  
  interface PokemonCardModel {
  name: string
  weight: number
  imageUrl: string
  types: string[]
  }
  //receive prop from pokemonList
    const props = defineProps<{
  pokemon: {
    name: string
    url: string
  }
}>()

   const pokemonDetails = ref<PokemonCardModel | null>(null)


onMounted(async () => {
  try {
    const response = await fetch(props.pokemon.url)
    const data = await response.json()
    
    pokemonDetails.value =  {
      name: data.name,
      weight: data.weight,
      imageUrl:
        data.sprites.other?.['official-artwork']?.front_default ??
        data.sprites.front_default ??
        '',
      types: data.types.map((t: any) => t.type.name),
    }
  } catch (error) {
    console.error(error)
  }
})
</script>
   