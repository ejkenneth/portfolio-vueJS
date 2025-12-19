<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-sm border-b border-gray-200"
  >
    <nav class="container mx-auto px-6 md:px-12 lg:px-16 py-4">
      <div class="flex items-center justify-between">
        <a href="#hero" class="text-2xl font-bold text-gradient"> &lt;Dev/&gt; </a>

        <!-- Desktop Navigation -->
        <ul class="hidden md:flex space-x-6">
          <li v-for="item in navItems" :key="item.id">
            <a
              v-if="item.id !== 4"
              :href="item.to"
              class="text-gray-700 hover:text-blue-600 transition-colors px-3 py-2 rounded-lg hover:bg-gray-100 text-base font-medium"
            >
              {{ item.label }}
            </a>
            <a
              v-else
              :href="item.to"
              class="text-white bg-blue-600 hover:bg-blue-700 transition-all px-6 py-2.5 rounded-lg font-medium shadow-sm hover:shadow-md text-base"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>

        <!-- Mobile Menu Button -->
        <button
          class="md:hidden text-gray-700 hover:text-accent transition-colors"
          aria-label="Toggle menu"
          @click="toggleMenu"
        >
          <svg
            v-if="!isMenuOpen"
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Mobile Navigation -->
      <transition name="slide-fade">
        <ul v-if="isMenuOpen" class="md:hidden mt-4 space-y-3 pb-4">
          <li v-for="item in navItems" :key="item.id">
            <router-link
              :to="item.to"
              class="block text-gray-700 hover:text-accent transition-colors duration-300 py-2 text-base"
              @click="closeMenu"
            >
              {{ item.label }}
            </router-link>
          </li>
        </ul>
      </transition>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'AppHeader',
  data() {
    return {
      isMenuOpen: false,
      navItems: [
        { id: 1, label: 'Accueil', to: '/' },
        { id: 2, label: 'À propos', to: '/about' },
        { id: 3, label: 'Projets', to: '/projects' },
        { id: 4, label: 'Contact', to: '/contact' },
      ],
    }
  },
  methods: {
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen
    },
    closeMenu() {
      this.isMenuOpen = false
    },
  },
}
</script>

<style scoped>
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}
</style>
