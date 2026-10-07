<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200"
  >
    <nav class="container mx-auto px-4 sm:px-6 md:px-12 lg:px-16 py-3 md:py-4">
      <div class="flex items-center justify-between">
        <router-link to="/" class="text-xl sm:text-2xl font-bold text-gradient" @click="closeMenu">
          &lt;Dev/&gt;
        </router-link>

        <!-- Navigation desktop -->
        <ul class="hidden md:flex items-center space-x-2 lg:space-x-6">
          <li v-for="item in navItems" :key="item.id">
            <router-link
              v-if="item.id !== 4"
              :to="item.to"
              class="text-gray-700 hover:text-blue-600 transition-colors px-3 py-2 rounded-lg hover:bg-gray-100 text-base font-medium"
            >
              {{ item.label }}
            </router-link>
            <router-link
              v-else
              :to="item.to"
              class="text-white bg-blue-600 hover:bg-blue-700 transition-all px-5 lg:px-6 py-2.5 rounded-lg font-medium shadow-sm hover:shadow-md text-base"
            >
              {{ item.label }}
            </router-link>
          </li>
        </ul>

        <!-- Bouton menu mobile -->
        <button
          class="md:hidden p-2 -mr-2 text-gray-700 hover:text-blue-600 transition-colors"
          aria-label="Toggle menu"
          :aria-expanded="isMenuOpen"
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

      <!-- Navigation mobile -->
      <transition name="slide-fade">
        <ul
          v-if="isMenuOpen"
          class="md:hidden mt-3 pb-3 space-y-1 max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <li v-for="item in navItems" :key="item.id">
            <router-link
              :to="item.to"
              class="block py-3 px-3 rounded-lg text-base font-medium transition-colors"
              :class="
                item.id === 4
                  ? 'text-white bg-blue-600 hover:bg-blue-700 text-center mt-2'
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
              "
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
  watch: {
    $route() {
      this.closeMenu()
    },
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
