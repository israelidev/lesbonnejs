import { defineStore } from 'pinia'
import { ref } from 'vue'


export const usePiecesStore = defineStore('pieces', () => {
    const pieces = ref([
        {
            id: 1,
            nom: "Ampoule LED",
            prix: 60,
            categorie: "Optiques",
            image: "/src/assets/ampoule-led.png",
            description: "Distance d eclairage:100 metres!",
            disponible: "non"
        },
        {
            id: 2,
            nom: "Plaquettes de frein (x4)",
            prix: 40,
            categorie: "Freinage",
            image: "/src/assets/plaquettes-frein.png",
            description: "Une qualite de freinage optimale,par tous temps",
            disponible: "oui"
        },
        {
            id: 3,
            nom: "Ampoule boîte à gants",
            prix: 5.49,
            categorie: "Optiques",
            image: "/src/assets/ampoule-boite-a-gants.png",
            description: "Pour y voir plus clair dans l'habitacle",
            disponible: "non"
        },
        {
            id: 4,
            nom: "Liquide de frein",
            prix: 9.60,
            categorie: "Freinage",
            image: "/src/assets/liquide-frein.png",
            disponible: "oui"
        },
        {
            id: 5,
            nom: "Balai d'essuie-glace",
            prix: 29.10,
            image: "/src/assets/balai-essuie-glace.png",
            description: "Performance d'essuyage au top! Longueur:550mm",
            disponible: "oui"
        }



    ])

         return { 
            pieces 
        }

})
