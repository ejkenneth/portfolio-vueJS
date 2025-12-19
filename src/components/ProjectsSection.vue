<template>
  <section id="projects" class="py-16 md:py-20 bg-white">
    <div class="container mx-auto px-6 md:px-12 lg:px-16">
      <div class="text-center mb-12 max-w-3xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Mes projets</h2>
        <p class="text-lg text-gray-600">Découvrez une sélection de mes réalisations récentes.</p>
      </div>

      <!-- Grille des projets -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <div
          v-for="project in projects"
          :key="project.id"
          class="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
        >
          <!-- Image du projet -->
          <div class="relative overflow-hidden h-52">
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            ></div>
          </div>

          <!-- Contenu du projet -->
          <div class="p-6">
            <h3
              class="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors duration-300"
            >
              {{ project.title }}
            </h3>
            <p class="text-gray-600 mb-5 leading-relaxed text-sm">
              {{ project.description }}
            </p>

            <!-- Technologies utilisées -->
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full border border-gray-200 font-medium"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Message si pas de projets -->
      <div v-if="projects.length === 0" class="text-center py-12">
        <i class="fas fa-code text-5xl text-gray-300 mb-4"></i>
        <h3 class="text-xl font-semibold text-gray-700 mb-2">Projets à venir</h3>
        <p class="text-gray-500">Je travaille actuellement sur de nouveaux projets passionnants.</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ProjectsSection',
  data() {
    return {
      projects: [
        {
          id: 1,
          title: 'Système de Suivi - SRPADME',
          description:
            'Plateforme de gestion de prêts avec suivi des crédits, contentieux, et reporting avancé pour institutions financières.',
          image: '/assets/interface-accueil-SRPADME.png',
          technologies: ['Template dashboard', 'Laravel', 'MySQL', 'Bootstrap'],
        },
        {
          id: 2,
          title: 'Gestion de Stock - Cave à Vin',
          description:
            "Application web complète pour la gestion d'une cave à vin avec inventaire, suivi des ventes, et reporting financier en temps réel.",
          image: '/assets/app-gestion-vin.png',
          technologies: ['Template dashboard', 'Laravel', 'MySQL', 'Bootstrap'],
        },
        {
          id: 3,
          title: 'Site WordPress - ALLÔ COFFI',
          description:
            "Site vitrine professionnel pour agence de communication visuelle. Services offerts : design d'identité visuelle (logos), création print (affiches), développement web (sites vitrines) et solutions de visibilité digitale. Design optimisé pour la conversion.",
          image: '/assets/site-wordpress.png',
          technologies: ['WordPress'],
        },
      ],
    }
  },
}
</script>

<style scoped>
/* Animation d'entrée pour les cartes */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.grid > div {
  animation: fadeInUp 0.5s ease-out forwards;
  opacity: 0;
}

.grid > div:nth-child(1) {
  animation-delay: 0.1s;
}
.grid > div:nth-child(2) {
  animation-delay: 0.2s;
}
.grid > div:nth-child(3) {
  animation-delay: 0.3s;
}
.grid > div:nth-child(4) {
  animation-delay: 0.4s;
}
.grid > div:nth-child(5) {
  animation-delay: 0.5s;
}
.grid > div:nth-child(6) {
  animation-delay: 0.6s;
}
</style>
