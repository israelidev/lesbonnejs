<template>
  <div class="q-pa-md row items-start q-gutter-md">
    <q-card v-for="piece in store.pieces" :key="piece.id" class="my-card">
      <img :src="piece.image" />

      <q-card-section>
        <div class="text-h6">{{ piece.nom }}</div>
        <div class="text-subtitle2">{{ piece.prix }} €</div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        {{ piece.description }}
      </q-card-section>
    </q-card>
  </div>


</template>

<script setup>
import { usePiecesStore } from '../stores/pieces-store'

const store = usePiecesStore()

function getImageUrl(imageName) {
  return new URL(`../assets/${imageName}`, import.meta.url).href
}
</script>

<style scoped>
.my-card {
  width: 250px;
  height: 350px;
  display: flex;
  flex-direction: column;
}

.my-card img {
  width: 100%;
  height: 180px;
  object-fit: contain;
  padding: 16px;
}
</style>