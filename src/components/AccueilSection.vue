<template>
  <section id="about" class="py-16 md:py-20 bg-white">
    <div class="container mx-auto px-6 md:px-12 lg:px-16">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
        À Propos de Moi
      </h2>

      <div class="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
        <!-- Image -->
        <div class="order-2 md:order-1">
          <img
            src="/assets/accueil-coding.png"
            alt="Coding illustration"
            class="rounded-xl shadow-2xl w-full max-w-md mx-auto"
          />
        </div>

        <!-- Content -->
        <div class="order-1 md:order-2">
          <h3 class="text-2xl font-semibold mb-4 text-gray-800">
            Ingénieur Logiciel - Développeur Fullstack
          </h3>
          <p class="text-gray-600 mb-5 leading-relaxed text-base">
            Titulaire d'un Master en Informatique, spécialité Génie Logiciel, obtenu à l'IFRI
            (Institut de Formation et de Recherche en Informatique - UAC) après une Licence à
            l'ENEAM, je conçois et développe des applications web modernes, performantes et bien
            structurées.
          </p>
          <p class="text-gray-600 mb-6 leading-relaxed text-base">
            Entre stages, projets freelance et certifications (DevOps, Cloud, Agile, Data
            Engineering), j'ai appris à mener un projet de l'analyse du besoin jusqu'à la livraison.
            J'accorde autant d'importance à un code propre et maintenable qu'à une expérience
            utilisateur soignée.
          </p>
          <div class="mt-8">
            <router-link
              to="/about"
              class="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors group text-base"
            >
              En savoir plus
              <svg
                class="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection',
}
</script>
