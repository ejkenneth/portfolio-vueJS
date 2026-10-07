<template>
  <section
    class="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50 overflow-x-hidden"
  >
    <div class="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
      <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 text-center">
        {{ title }}
      </h2>
      <p
        v-if="subtitle"
        class="text-base sm:text-lg text-gray-600 text-center mb-8 sm:mb-12 max-w-3xl mx-auto"
      >
        {{ subtitle }}
      </p>

      <div class="max-w-5xl mx-auto">
        <div class="relative">
          <!-- Ligne verticale -->
          <div
            class="absolute left-5 md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"
          />

          <!-- Expériences -->
          <div
            v-for="(item, index) in experiences"
            :key="index"
            class="timeline-item relative mb-8 md:mb-10 last:mb-0"
          >
            <div
              class="flex flex-col md:flex-row md:items-center md:justify-between"
              :class="index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'"
            >
              <!-- Point de la timeline -->
              <div
                class="absolute left-5 md:left-1/2 top-4 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10"
              >
                <div class="relative">
                  <div
                    class="w-10 h-10 md:w-14 md:h-14 rounded-full bg-white shadow-lg flex items-center justify-center border-[3px] md:border-4 border-blue-500 relative z-10"
                  >
                    <span class="text-base md:text-xl">{{ item.icon }}</span>
                  </div>
                  <div class="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-20" />
                </div>
              </div>

              <!-- Carte -->
              <div
                class="ml-14 md:ml-0 md:w-5/12 min-w-0"
                :class="index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:pl-8'"
              >
                <div
                  class="bg-white rounded-xl shadow-lg p-4 sm:p-5 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4"
                  :class="item.type === 'work' ? 'border-blue-500' : 'border-green-500'"
                >
                  <!-- Badge -->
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

                  <h3 class="text-base sm:text-lg font-bold text-gray-900 mb-2 break-words">
                    {{ item.title }}
                  </h3>

                  <!-- Entreprise / École (lien facultatif) -->
                  <p class="mb-2 text-sm font-semibold">
                    <a
                      v-if="item.url"
                      :href="item.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline underline-offset-2 transition-colors"
                      :aria-label="`Visiter le site de ${item.company} (nouvel onglet)`"
                    >
                      {{ item.company }}
                      <svg
                        class="w-3.5 h-3.5 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>
                    <span v-else class="text-blue-600">{{ item.company }}</span>
                  </p>

                  <div
                    class="flex items-center gap-2 text-xs text-gray-500 mb-3"
                    :class="index % 2 === 0 ? 'md:justify-end' : ''"
                  >
                    <svg
                      class="w-4 h-4 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span class="font-medium">{{ item.period }}</span>
                  </div>

                  <p class="text-gray-600 leading-relaxed mb-3 text-sm">
                    {{ item.description }}
                  </p>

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

              <!-- Espace pour l'alternance (desktop uniquement) -->
              <div class="hidden md:block md:w-5/12" />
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
          title: 'Stage Professionnel',
          company: 'Harnix SAS',
          url: 'https://www.harnix.bj/',
          period: 'Janvier 2026 - Juin 2026',
          description:
            " Participation à la mise en place de l'environnement de développement d'un projet; Conception des interfaces web ergonomiques; Collaboration avec les membres de l'équipe sur diverses missions.",
          skills: ['Next.js', 'Git', 'React Js', 'Laravel', 'MySQL'],
        },
        {
          type: 'work',
          icon: '💼',
          title: "Stage de fin d'études",
          company: '2SND',
          url: 'https://2sndtechnologies.com/',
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
          url: 'https://padme.bj/',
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

.timeline-item {
  animation: fadeInUp 0.6s ease-out;
}

@media (prefers-reduced-motion: reduce) {
  .timeline-item {
    animation: none;
  }
}
</style>
