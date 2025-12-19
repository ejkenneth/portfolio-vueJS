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
          <h3 class="text-2xl font-semibold mb-4 text-gray-800">Développeur Junior Fullstack</h3>
          <p class="text-gray-600 mb-5 leading-relaxed text-base">
            Ingénieur logiciel en formation à l'IFRI (Institut de Formation et de Recherche en
            Informatique) et diplomé de l'ENEAM (École Nationale d'Électricité et de Mécanique), je
            me spécialise dans la création d'interfaces web et le développement d'applications
            modernes et dynamiques.
          </p>
          <p class="text-gray-600 mb-6 leading-relaxed text-base">
            J'aime apprendre de nouvelles technologies et relever des défis techniques. Mon objectif
            est de créer des expériences utilisateur exceptionnelles tout en maintenant un code
            propre et maintenable.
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
