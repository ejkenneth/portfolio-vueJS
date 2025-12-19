<template>
  <footer class="bg-secondary border-t border-slate-700 text-slate-400">
    <div class="container mx-auto px-6 md:px-12 lg:px-16 py-12">
      <!-- Main content -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <!-- About -->
        <div>
          <h3 class="text-white font-semibold mb-4">À propos</h3>
          <p class="text-sm leading-relaxed">
            Développeur junior fullstack, passionné par la création d’applications web modernes,
            performantes et maintenables.
          </p>
        </div>
        <!-- Navigation -->
        <div>
          <h3 class="text-white font-semibold mb-4">Navigation</h3>
          <ul class="space-y-2 text-sm">
            <li v-for="link in navLinks" :key="link.name">
              <a :href="link.href" class="hover:text-accent transition-colors">
                {{ link.name }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-white font-semibold mb-4">Contact</h3>
          <ul class="space-y-3 text-sm">
            <li class="flex items-center gap-2">
              <span>📧</span>
              <a :href="`mailto:${contact.email}`" class="hover:text-accent transition-colors">
                {{ contact.email }}
              </a>
            </li>
            <li class="flex items-center gap-2">
              <span>📞</span>
              <a :href="`tel:${contact.phone}`" class="hover:text-accent transition-colors">
                {{ contact.phone }}
              </a>
            </li>
            <li class="flex items-center gap-2">
              <span>📍</span>
              <span>{{ contact.location }}</span>
            </li>
          </ul>
        </div>

        <!-- Socials -->
        <div>
          <h3 class="text-white font-semibold mb-4">Réseaux</h3>
          <div class="flex items-center gap-5">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 flex items-center justify-center bg-white/70 rounded-lg transition-all duration-300 hover:scale-110 border border-white/20"
              :aria-label="social.name"
            >
              <img :src="social.icon" :alt="`${social.name} icon`" class="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom -->
      <div
        class="mt-12 border-t border-slate-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs"
      >
        <p>© {{ currentYear }} Portfolio Développeur Fullstack. Tous droits réservés.</p>
        <p>Développé en Vue.js & Tailwind CSS</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter',
  data() {
    return {
      currentYear: new Date().getFullYear(),
      navLinks: [
        { name: 'Accueil', href: '/' },
        { name: 'À propos', href: '/about' },
        { name: 'Projets', href: '/projects' },
        { name: 'Contact', href: '/contact' },
      ],
      contact: {
        email: 'assoutokenneth8@gmail.com',
        phone: '+229 01 51 67 74 80',
        location: 'Bénin',
      },
      socials: [
        {
          name: 'GitHub',
          url: 'https://github.com',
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
