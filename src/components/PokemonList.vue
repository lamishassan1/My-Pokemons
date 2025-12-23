<template>
    <!-- vue expects a unique key for each pokemon. so we create key--> 
    <!-- in third line we pass pokemon object as prop to card vue-->
 <div>
  <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
  <PokemonCard
   v-for="pokemon in pokemons" 
   v-bind:key="pokemon.name"
   :pokemon="pokemon" 
  />
 </div> 
 <!--two way binding we pass the current page as prop and listen for event from child component to update it-->
 <div  class="flex justify-center border rounded px-4 py-4">
      <Pagination
       v-model:currentPage="currentPage"
        :total-items="totalPokemonCount"
        :page-size="pageSize"
      />
</div>
</div>
</template>

<!-- using typescript to extract fields from raw data-->
<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import PokemonCard from './PokemonCard.vue'
import Pagination from './Pagination.vue'

const currentPage = ref(1)
const pageSize = 20
const totalPokemonCount = ref(0)

//how many pokemons to skip when pages change
const offset = computed(() => (currentPage.value - 1) * pageSize)
 //definde shape of pokemon object
interface PokemonListItem {
  name: string
  url: string

}
const pokemons = ref<PokemonListItem[]>([])

const fetchPokemons = async () => {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${pageSize}&offset=${offset.value}`)
    const data = await response.json()
    pokemons.value = data.results
    totalPokemonCount.value = data.count
  } catch (error) {
    console.error(error)
  }
}
onMounted(fetchPokemons)
watch(currentPage, fetchPokemons)
</script>