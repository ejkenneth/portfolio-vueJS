<template>
  <section id="competences" class="py-16 md:py-20 bg-gray-50">
    <div class="container mx-auto px-6 md:px-12 lg:px-16">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">Mes Compétences</h2>
      <p class="text-gray-700 text-center mb-10 max-w-3xl mx-auto text-base">
        Un aperçu des technologies et des outils que j'utilise quotidiennement pour créer des
        applications modernes et performantes.
      </p>

      <!-- Onglets de filtrage -->
      <div class="flex flex-wrap justify-center gap-3 mb-10">
        <button
          v-for="tab in tabs"
          :key="tab"
          @click="activeTab = tab"
          class="px-5 py-2.5 rounded-lg font-medium transition-all duration-300 text-sm"
          :class="
            activeTab === tab
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
          "
        >
          {{ tab }}
        </button>
      </div>

      <!-- Grille des compétences -->
      <div class="max-w-6xl mx-auto">
        <!-- Affichage en fonction du filtre actif -->
        <div v-if="activeTab === 'Tous'">
          <!-- Ligne 1 (Toutes les compétences) -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div
              v-for="skill in firstRowSkills"
              :key="skill.name"
              class="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div class="flex justify-between items-start mb-3">
                <span class="text-base font-bold text-gray-900">{{ skill.name }}</span>
                <span class="text-blue-600 font-bold text-base">{{ skill.percentage }}%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div
                  class="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                  :style="{ width: skill.percentage + '%' }"
                ></div>
              </div>
              <div class="mt-2">
                <span class="text-xs text-gray-500">{{ skill.categoryLabel }}</span>
              </div>
            </div>
          </div>

          <!-- Ligne 2 -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div
              v-for="skill in secondRowSkills"
              :key="skill.name"
              class="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div class="flex justify-between items-start mb-3">
                <span class="text-base font-bold text-gray-900">{{ skill.name }}</span>
                <span class="text-blue-600 font-bold text-base">{{ skill.percentage }}%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div
                  class="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                  :style="{ width: skill.percentage + '%' }"
                ></div>
              </div>
              <div class="mt-2">
                <span class="text-xs text-gray-500">{{ skill.categoryLabel }}</span>
              </div>
            </div>
          </div>

          <!-- Ligne 3 -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              v-for="skill in thirdRowSkills"
              :key="skill.name"
              class="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div class="flex justify-between items-start mb-3">
                <span class="text-base font-bold text-gray-900">{{ skill.name }}</span>
                <span class="text-blue-600 font-bold text-base">{{ skill.percentage }}%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div
                  class="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                  :style="{ width: skill.percentage + '%' }"
                ></div>
              </div>
              <div class="mt-2">
                <span class="text-xs text-gray-500">{{ skill.categoryLabel }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Affichage pour les filtres spécifiques -->
        <div v-else>
          <div
            v-if="filteredSkills.length > 0"
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <div
              v-for="skill in filteredSkills"
              :key="skill.name"
              class="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div class="flex justify-between items-start mb-3">
                <span class="text-base font-bold text-gray-900">{{ skill.name }}</span>
                <span class="text-blue-600 font-bold text-base">{{ skill.percentage }}%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div
                  class="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                  :style="{ width: skill.percentage + '%' }"
                ></div>
              </div>
              <div class="mt-2">
                <span class="text-xs text-gray-500">{{ skill.categoryLabel }}</span>
              </div>
            </div>
          </div>

          <!-- Message si aucune compétence pour le filtre -->
          <div v-else class="text-center py-12">
            <p class="text-gray-500 text-base">Aucune compétence trouvée pour cette catégorie.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'CompetenceSection',
  data() {
    return {
      tabs: ['Tous', 'Frontend', 'Mobile', 'Backend', 'Cms', 'Methodology', 'Autre'],
      activeTab: 'Tous',
      skills: [
        {
          name: 'JavaScript',
          percentage: 80,
          category: 'Frontend',
          categoryLabel: 'Frontend',
        },
        {
          name: 'TypeScript',
          percentage: 40,
          category: 'Frontend',
          categoryLabel: 'Frontend',
        },
        {
          name: 'React',
          percentage: 70,
          category: 'Frontend',
          categoryLabel: 'Frontend',
        },
        {
          name: 'Vue.js',
          percentage: 75,
          category: 'Frontend',
          categoryLabel: 'Frontend',
        },
        {
          name: 'Tailwind CSS',
          percentage: 90,
          category: 'Frontend',
          categoryLabel: 'Frontend',
        },
        {
          name: 'Flutter',
          percentage: 60,
          category: 'Mobile',
          categoryLabel: 'Mobile',
        },
        {
          name: 'Laravel',
          percentage: 80,
          category: 'Backend',
          categoryLabel: 'Backend',
        },
        {
          name: 'PHP',
          percentage: 75,
          category: 'Backend',
          categoryLabel: 'Backend',
        },
        {
          name: 'Python',
          percentage: 70,
          category: 'Backend',
          categoryLabel: 'Backend',
        },
        {
          name: 'WordPress',
          percentage: 75,
          category: 'Cms',
          categoryLabel: 'Cms',
        },
        {
          name: 'Agile Methodology',
          percentage: 80,
          category: 'Methodology',
          categoryLabel: 'Methodology',
        },
        {
          name: 'API Integration',
          percentage: 60,
          category: 'Autre',
          categoryLabel: 'Autre',
        },
      ],
    }
  },
  computed: {
    // Compétences filtrées selon la catégorie active
    filteredSkills() {
      if (this.activeTab === 'Tous') {
        return this.skills
      }
      // Filtrage par catégorie
      return this.skills.filter((skill) => skill.category === this.activeTab)
    },

    // Compétences pour la première ligne (affichage "Tous")
    firstRowSkills() {
      return this.skills.slice(0, 4)
    },

    // Compétences pour la deuxième ligne (affichage "Tous")
    secondRowSkills() {
      return this.skills.slice(4, 8)
    },

    // Compétences pour la troisième ligne (affichage "Tous")
    thirdRowSkills() {
      return this.skills.slice(8, 12)
    },
  },
}
</script>
