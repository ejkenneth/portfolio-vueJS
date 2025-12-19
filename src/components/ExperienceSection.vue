<template>
  <section class="py-16 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
    <div class="container mx-auto px-6 md:px-12 lg:px-16">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
        {{ title }}
      </h2>
      <p v-if="subtitle" class="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
        {{ subtitle }}
      </p>

      <div class="max-w-5xl mx-auto">
        <!-- Timeline -->
        <div class="relative">
          <!-- Vertical Line -->
          <div
            class="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"
          />

          <!-- Experience Items -->
          <div v-for="(item, index) in experiences" :key="index" class="relative mb-10 last:mb-0">
            <div
              class="flex flex-col md:flex-row items-start md:items-center gap-8"
              :class="index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'"
            >
              <!-- Timeline Dot -->
              <div
                class="absolute left-8 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center"
              >
                <div class="relative">
                  <div
                    class="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center border-4 border-blue-500 z-10"
                  >
                    <span class="text-xl">{{ item.icon }}</span>
                  </div>
                  <div
                    class="absolute inset-0 w-14 h-14 rounded-full bg-blue-500 animate-ping opacity-20"
                  />
                </div>
              </div>

              <!-- Content Card -->
              <div
                class="ml-24 md:ml-0 w-full md:w-5/12"
                :class="index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'"
              >
                <div
                  class="bg-white rounded-xl shadow-lg p-5 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4"
                  :class="item.type === 'work' ? 'border-blue-500' : 'border-green-500'"
                >
                  <!-- Type Badge -->
                  <div
                    class="flex items-center gap-2 mb-3"
                    :class="index % 2 === 0 ? 'md:justify-end' : ''"
                  >
                    <span
                      class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"
                      :class="
                        item.type === 'work'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-green-100 text-green-700'
                      "
                    >
                      {{ item.type === 'work' ? '💼 Expérience' : '🎓 Formation' }}
                    </span>
                  </div>

                  <!-- Title -->
                  <h3 class="text-lg font-bold text-gray-900 mb-2">
                    {{ item.title }}
                  </h3>

                  <!-- Company/School -->
                  <p class="text-blue-600 font-semibold mb-2 text-sm">
                    {{ item.company }}
                  </p>

                  <!-- Period -->
                  <div
                    class="flex items-center gap-2 text-xs text-gray-500 mb-3"
                    :class="index % 2 === 0 ? 'md:justify-end' : ''"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span class="font-medium">{{ item.period }}</span>
                  </div>

                  <!-- Description -->
                  <p class="text-gray-600 leading-relaxed mb-3 text-sm">
                    {{ item.description }}
                  </p>

                  <!-- Skills -->
                  <div
                    class="flex flex-wrap gap-2"
                    :class="index % 2 === 0 ? 'md:justify-end' : ''"
                  >
                    <span
                      v-for="skill in item.skills"
                      :key="skill"
                      class="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium hover:bg-gray-200 transition-colors"
                    >
                      {{ skill }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Empty space for alternating layout -->
              <div class="hidden md:block w-5/12" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ExperienceTimeline',
  props: {
    title: {
      type: String,
      default: 'Mon Experience Professionnelle',
    },
    subtitle: {
      type: String,
      default: 'Mon parcours professionnel et projet',
    },
  },
  data() {
    return {
      experiences: [
        {
          type: 'work',
          icon: '💼',
          title: "Stage de fin d'études",
          company: '2SND',
          period: '2024 - 2025',
          description:
            "système d'analyse des sentiments des utilisateurs sur les réseaux sociaux en utilisant le traitement du langage naturel (NLP) et le machine learning.",
          skills: ['Python', 'Git', 'NLP', 'Scikit-learn', 'Pandas'],
        },
        {
          type: 'work',
          icon: '💼',
          title: 'Developpeur Web',
          company: 'Freelance',
          period: '2024 - Présent',
          description:
            "Conception et développement d'une application web dédiée à la gestion de trésorerie (INLOG), assurant la robustesse et la sécurité du système.",
          skills: ['HTML/CSS', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
        },
        {
          type: 'work',
          icon: '💼',
          title: 'Stage académique',
          company: 'PADME',
          period: '2022 - 2023',
          description:
            "Conception et développement d'une application web dédiée au suivi des remboursements SR PADME.",
          skills: ['Template Bootstrap', 'laravel', 'MySQL'],
        },
        {
          type: 'work',
          icon: '💼',
          title: 'Stage académique',
          company: 'LE CREATEUR',
          period: '2021 - 2022',
          description:
            "Conception et développement d'une application web dédiée à la gestion de trésorerie (INLOG), assurant la robustesse et la sécurité du système.",
          skills: ['HTML/CSS', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
        },
      ],
    }
  },
}
</script>

<style scoped>
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.relative > div {
  animation: fadeInUp 0.6s ease-out;
}

@keyframes ping {
  75%,
  100% {
    transform: scale(2);
    opacity: 0;
  }
}

.animate-ping {
  animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}
</style>
