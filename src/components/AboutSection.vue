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
            src="/assets/about-coding-illustration.jpg"
            alt="Coding illustration"
            class="rounded-xl shadow-2xl w-full max-w-md mx-auto"
          />
        </div>

        <!-- Content -->
        <div class="order-1 md:order-2">
          <h3 class="text-2xl font-semibold mb-4 text-gray-800">Développeur Junior Fullstack</h3>
          <p class="text-gray-600 mb-5 leading-relaxed text-base">
            Développeur junior motivé, je m’intéresse au développement d’applications web et à la
            mise en place de solutions fonctionnelles et bien structurées. J’aime participer à des
            projets concrets qui me permettent d’apprendre, de progresser et de mettre en pratique
            mes compétences techniques. Sérieux et impliqué, je cherche à évoluer dans un
            environnement stimulant, au contact de développeurs expérimentés, afin de renforcer mes
            connaissances tout en apportant une réelle valeur aux projets sur lesquels je travaille.
          </p>

          <div>
            <h4 class="text-xl font-semibold mb-4 text-accent">Soft Skills</h4>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="soft in softSkills"
                :key="soft"
                class="px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-700 font-medium"
              >
                {{ soft }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection',
  data() {
    return {
      softSkills: [
        "Travail d'équipe",
        'Communication',
        'Résolution de problèmes',
        'Autonomie',
        'Curiosité',
        'Adaptabilité',
      ],
    }
  },
}
</script>
