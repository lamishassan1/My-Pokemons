<template>
  <div class="border-4 border-yellow-400 p-6" v-if="pokemonDetails"> 
   <div class="flex justify-center gap-8 font-bold"> <div class="capitalize hover:uppercase">{{ pokemonDetails.name }}</div>
   <div class="text-emerald-800">{{ pokemonDetails.base_experience }} HP </div> 
  </div>
   
  <div class="flex justify-center mt-4">
   <div class="w-32 group">
    <div class="border-4 border-red-500 rounded-lg bg-white shadow-lg transition duration-300 ease-out
     group-hover:shadow-2xl group-hover:-translate-y-1 group-hover:scale-105">
   <img :src="pokemonDetails.imageUrl" class="group-hover:hidden"/>
   <img :src="pokemonDetails.BackURL" class="hidden group-hover:block w-full h-full"/>
    </div>
  <div class="hidden group-hover:block text-center text-sm mt-1">
    Weight: {{ pokemonDetails.weight }}
  </div>
  <div class="hidden group-hover:flex justify-center gap-2 text-sm mt-1"> 
    <span v-for="type in pokemonDetails.types" :key="type"> {{ type }}
    </span>
  </div>
  </div> 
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
