
<template>
    <!-- v model updates localpage when user clicks on it-->
  <fwb-pagination
    v-model="localPage"
    :total-items="totalItems"
    :items-per-page="pageSize"
    :list-classes="listClasses"
  />
</template>

<script setup lang="ts">
import { ref, watch } from 'vue' 
import { FwbPagination } from 'flowbite-vue'

// Props from pokemonList 
// we cant directly update a prop inside a child so we creat a local reactive variable: localPage
const props = defineProps<{
  currentPage: number
  totalItems: number
  pageSize: number
}>()
 // declare the event that the child component can emit and this event  will carry a number
const emit = defineEmits<{ 'update:currentPage': number }>()
const localPage = ref(props.currentPage)
//emit changes back to pokemonList
watch(localPage, (newPage) => {
  emit('update:currentPage', newPage)
})

</script>

