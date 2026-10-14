<template>
  <section
    id="hero"
    class="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
  >
    <!-- Background Image with Overlay -->
    <div class="absolute inset-0 z-0">
      <img
        src="/assets/hero-developer-workspace.jpg"
        alt="Developer workspace"
        class="w-full h-full object-cover opacity-20"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-primary/50 to-primary" />
    </div>

    <div class="container mx-auto px-6 md:px-12 lg:px-16 relative z-10">
      <div class="flex flex-col md:flex-row items-center justify-between gap-12 max-w-7xl mx-auto">
        <!-- Text Content -->
        <div class="flex-1 text-center md:text-left animate-fade-in">
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Bonjour, je suis
            <span class="text-gradient block mt-2">Kenneth ASSOUTO</span>
          </h1>

          <p class="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto md:mx-0">
            Passionné par la création d'applications web modernes et performantes, ainsi que par la
            manipulation et le traitement des données.
          </p>

          <div class="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="/contact"
              class="px-4 py-2 bg-accent text-white rounded-lg hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg text-base font-medium"
            >
              Me contacter
            </a>
            <a
              href="/projects"
              class="px-4 py-2 border-2 border-accent text-accent rounded-lg hover:bg-accent hover:text-white transition-all duration-300 transform hover:scale-105 text-base font-medium"
            >
              Voir mes projets
            </a>
          </div>

          <!-- Social Links with Images -->
          <div class="flex gap-6 mt-8 justify-center md:justify-start">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="w-8 h-8 flex items-center justify-center bg-white/70 rounded-lg transition-all duration-300 hover:scale-110 border border-white/20"
              :aria-label="social.name"
            >
              <img :src="social.icon" :alt="`${social.name} icon`" class="w-5 h-5" />
            </a>
          </div>
        </div>

        <!-- Profile Image -->
        <div class="flex-1 flex justify-center animate-fade-in-delayed">
          <div class="relative">
            <div class="absolute inset-0 bg-accent/20 rounded-full blur-3xl" />
            <img
              src="/assets/profile.jpg"
              alt="Profile"
              class="relative w-56 h-56 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full object-cover border-4 border-accent shadow-2xl"
            />
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#about" class="text-slate-400 hover:text-accent transition-colors">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HeroSection',
  data() {
    return {
      socials: [
        {
          name: 'GitHub',
          url: 'https://github.com/ejkenneth',
          icon: '/assets/icons/github.svg', // Chemin vers image GitHub
        },
        {
          name: 'LinkedIn',
          url: 'https://www.linkedin.com/in/kenneth-assouto',
          icon: '/assets/icons/linkedin.svg', // Chemin vers image LinkedIn
        },
        {
          name: 'Twitter',
          url: 'https://twitter.com',
          icon: '/assets/icons/twitter.svg', // Chemin vers image Twitter
        },
      ],
    }
  },
}
</script>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 1s ease-out;
}

.animate-fade-in-delayed {
  animation: fade-in 1s ease-out 0.3s both;
}

/* Amélioration du style des icônes */
img[alt*='icon'] {
  filter: brightness(0.8);
  transition: all 0.3s ease;
}

a:hover img[alt*='icon'] {
  filter: brightness(1);
  transform: scale(1.1);
}
</style>
