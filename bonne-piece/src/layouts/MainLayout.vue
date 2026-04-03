<template>
    <q-layout view="Hhh Lpr lFf"> 
  
  <q-header elevated>
    <q-toolbar>
      <div class="row items-center q-ma-md">
        <img src="../assets/logo-les-bonnes-pieces.png" style="height: 40px" class="q-mr-sm" />
        <q-toolbar-title>Les Bonne Pièces</q-toolbar-title>
      </div>
    </q-toolbar>
  </q-header>

  <q-drawer v-model="leftDrawerOpen" show-if-above bordered :width="400"  :class="`shadow-${5}`">
  <div class="text-center"><h4>filtres</h4>

  <div class="column q-gutter-sm q-px-md">
  <q-btn outline label="Trier par prix croissant" class="filter-btn" />
  <q-btn outline label="Filtrer les pièces non abordables" class="filter-btn" />
  <q-btn outline label="Trier les pièces qui ont une description" class="filter-btn" />
  <q-btn outline label="Trier par ordre décroissant" class="filter-btn" />
</div>
</div>

<q-separator class="q-my-lg"/>

    


  <div class="q-px-md">  
  <p class="text-subtitle1">Prix maximum:</p>
  <q-slider
    v-model="prixMax"
    label-always
    :min="0"
    :max="100"
    :step="2"
    color=primary
    thumb-size="20px"
    track-size="4px"
  />

        


    <div class="q-gutter-md" style="max-width: 300px">
        <q-separator/>

      <q-input filled v-model="text" label="Identifiant de la pièce :" />
      <q-input filled v-model="text" label="Nom d'utilisateur :" />
      <q-input filled v-model="text" label="Avis : " />

      <div style="width: 100px">
      <q-input filled v-model="text" label="Note : "/>
</div>

  <q-btn color="primary" label="Envoyer" />


</div>
</div>


     
  
    </q-drawer>

   

    <q-page-container>
      <!-- <PiecesComponent/> -->
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import PiecesComponent from 'src/components/PiecesComponent.vue';

const linksList = [
  {
    title: 'Docs',
    caption: 'quasar.dev',
    icon: 'school',
    link: 'https://quasar.dev'
  },
  {
    title: 'Github',
    caption: 'github.com/quasarframework',
    icon: 'code',
    link: 'https://github.com/quasarframework'
  },
  {
    title: 'Discord Chat Channel',
    caption: 'chat.quasar.dev',
    icon: 'chat',
    link: 'https://chat.quasar.dev'
  },
  {
    title: 'Forum',
    caption: 'forum.quasar.dev',
    icon: 'record_voice_over',
    link: 'https://forum.quasar.dev'
  },
  {
    title: 'Twitter',
    caption: '@quasarframework',
    icon: 'rss_feed',
    link: 'https://twitter.quasar.dev'
  },
  {
    title: 'Facebook',
    caption: '@QuasarFramework',
    icon: 'public',
    link: 'https://facebook.quasar.dev'
  },
  {
    title: 'Quasar Awesome',
    caption: 'Community Quasar projects',
    icon: 'favorite',
    link: 'https://awesome.quasar.dev'
  }
]

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>

<style scoped>
.my-slider {
  width: 80%;
  margin-top: 30px;
}

:deep(.q-slider__thumb) {
  opacity: 1 !important;
}

:deep(.q-slider__track) {
  opacity: 1 !important;
}

.filter-btn {
  width: 100%;
  white-space: normal;
  word-break: break-word;
  min-height: 40px;
  text-transform: none;
}
</style>
