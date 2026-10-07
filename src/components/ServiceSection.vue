<template>
  <section class="py-12 sm:py-16 bg-gray-50">
    <div class="container mx-auto px-4 sm:px-6">
      <!-- En-tête -->
      <div class="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">Mes Services</h2>
        <p class="text-lg md:text-xl text-gray-600">
          Des solutions complètes pour transformer vos idées en produits numériques performants
        </p>
      </div>

      <!-- Grid des services -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
        <div
          v-for="service in services"
          :key="service.title"
          class="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
          <div class="p-6 sm:p-8 h-full flex flex-col">
            <div class="flex items-center gap-4 mb-6">
              <div class="p-3 sm:p-4 rounded-xl shrink-0" :class="themes[service.theme].iconBg">
                <svg
                  class="w-7 h-7 sm:w-8 sm:h-8"
                  :class="themes[service.theme].icon"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    v-for="(d, i) in service.icon"
                    :key="i"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    :d="d"
                  />
                </svg>
              </div>
              <h3 class="text-xl sm:text-2xl font-bold text-gray-900 min-w-0">
                {{ service.title }}
              </h3>
            </div>

            <p class="text-gray-600 mb-6">{{ service.description }}</p>

            <ul class="space-y-3 mb-8">
              <li
                v-for="item in service.items"
                :key="item"
                class="flex items-center gap-2 text-gray-700"
              >
                <svg
                  class="w-5 h-5 shrink-0"
                  :class="themes[service.theme].check"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>{{ item }}</span>
              </li>
            </ul>

            <div
              class="mt-auto inline-flex items-center font-semibold transition-colors"
              :class="themes[service.theme].link"
            >
              En savoir plus
              <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ServicesSection',
  data() {
    return {
      // Classes écrites en entier pour que Tailwind les détecte
      themes: {
        blue: {
          iconBg: 'bg-blue-100',
          icon: 'text-blue-600',
          check: 'text-blue-500',
          link: 'text-blue-600 hover:text-blue-700',
        },
        green: {
          iconBg: 'bg-green-100',
          icon: 'text-green-600',
          check: 'text-green-500',
          link: 'text-green-600 hover:text-green-700',
        },
        purple: {
          iconBg: 'bg-purple-100',
          icon: 'text-purple-600',
          check: 'text-purple-500',
          link: 'text-purple-600 hover:text-purple-700',
        },
        orange: {
          iconBg: 'bg-orange-100',
          icon: 'text-orange-600',
          check: 'text-orange-500',
          link: 'text-orange-600 hover:text-orange-700',
        },
        indigo: {
          iconBg: 'bg-indigo-100',
          icon: 'text-indigo-600',
          check: 'text-indigo-500',
          link: 'text-indigo-600 hover:text-indigo-700',
        },
        red: {
          iconBg: 'bg-red-100',
          icon: 'text-red-600',
          check: 'text-red-500',
          link: 'text-red-600 hover:text-red-700',
        },
        teal: {
          iconBg: 'bg-teal-100',
          icon: 'text-teal-600',
          check: 'text-teal-500',
          link: 'text-teal-600 hover:text-teal-700',
        },
        pink: {
          iconBg: 'bg-pink-100',
          icon: 'text-pink-600',
          check: 'text-pink-500',
          link: 'text-pink-600 hover:text-pink-700',
        },
        cyan: {
          iconBg: 'bg-cyan-100',
          icon: 'text-cyan-600',
          check: 'text-cyan-500',
          link: 'text-cyan-600 hover:text-cyan-700',
        },
      },

      services: [
        {
          title: 'Frontend',
          theme: 'blue',
          icon: [
            'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
          ],
          description:
            'Interfaces utilisateur modernes, réactives et accessibles avec les dernières technologies web.',
          items: ['Applications React/Vue.js', 'Responsive Design', 'Performance & SEO'],
        },
        {
          title: 'Backend',
          theme: 'green',
          icon: [
            'M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
          ],
          description:
            'Architecture serveur robuste, APIs performantes et gestion de données sécurisées.',
          items: ['API REST', 'Bases de données', 'Authentification & Sécurité'],
        },
        {
          title: 'Mobile',
          theme: 'purple',
          icon: ['M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z'],
          description:
            'Applications natives et cross-platform pour Android avec expérience utilisateur optimale.',
          items: ['Flutter', 'Applications PWA'],
        },
        {
          title: 'CMS & E-commerce',
          theme: 'orange',
          icon: [
            'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z',
          ],
          description:
            'Solutions de gestion de contenu et plateformes e-commerce sur-mesure, évolutives et sécurisées.',
          items: ['WordPress', 'Boutiques en ligne', 'Admin personnalisés'],
        },
        {
          title: 'Consultation Technique',
          theme: 'indigo',
          icon: [
            'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
          ],
          description:
            'Expertise et conseils pour optimiser vos projets, choisir les bonnes technologies et architecturer vos solutions.',
          items: [
            'Audit de code & Performance',
            'Architecture logicielle',
            'Conseil technologique',
          ],
        },
        {
          title: 'Maintenance & Support',
          theme: 'red',
          icon: [
            'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
          ],
          description:
            'Suivi continu, mises à jour, corrections et support technique pour garantir la pérennité de vos applications.',
          items: ['Maintenance évolutive', 'Support technique', 'Hébergement & DevOps'],
        },

        // --- Nouveaux services : bureautique pour génie logiciel ---
        {
          title: 'Documentation Technique',
          theme: 'teal',
          icon: [
            'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
          ],
          description:
            'Rédaction claire et professionnelle des livrables qui accompagnent chaque projet logiciel.',
          items: [
            'Cahiers des charges & spécifications',
            'Modélisation UML & diagrammes',
            'Manuels utilisateur & rapports',
          ],
        },
        {
          title: 'Bureautique & Automatisation',
          theme: 'pink',
          icon: [
            'M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
          ],
          description:
            'Maîtrise des outils Microsoft et Google pour produire, analyser et automatiser vos documents.',
          items: [
            'Word, Excel & PowerPoint avancés',
            'Tableaux de bord & reporting',
            'Automatisation de tâches répétitives',
          ],
        },
        {
          title: 'Formation & Accompagnement',
          theme: 'cyan',
          icon: [
            'M12 14l9-5-9-5-9 5 9 5z',
            'M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z',
          ],
          description:
            'Prise en main des outils numériques et transmission des bonnes pratiques à vos équipes.',
          items: [
            'Formation Microsoft 365 & Google Workspace',
            'Supports pédagogiques & présentations',
            'Collaboration & gestion de projet',
          ],
        },
      ],
    }
  },
}
</script>
