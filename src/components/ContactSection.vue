<template>
  <section id="contact" class="py-16 md:py-20 bg-white">
    <div class="container mx-auto px-6 md:px-12 lg:px-16">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">Me Contacter</h2>
      <p class="text-gray-600 text-center mb-12 max-w-3xl mx-auto text-base">
        Une question ? Un projet ? N'hésitez pas à me contacter
      </p>

      <div class="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        <!-- Contact Info -->
        <div class="space-y-6">
          <div>
            <h3 class="text-2xl font-semibold mb-6 text-gray-900">Informations de contact</h3>
            <div class="space-y-4">
              <div
                v-for="info in contactInfo"
                :key="info.type"
                class="flex items-start gap-4 p-5 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div class="text-blue-600 mt-1 bg-blue-100 p-3 rounded-lg">
                  <img :src="info.icon" :alt="info.label" class="w-5 h-5" />
                </div>
                <div>
                  <h4 class="font-semibold mb-1 text-gray-700 text-sm">
                    {{ info.label }}
                  </h4>
                  <a
                    :href="info.link"
                    class="text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm"
                    :class="info.type === 'location' ? 'cursor-default hover:text-gray-600' : ''"
                  >
                    {{ info.value }}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-2xl font-semibold mb-6 text-gray-900">Réseaux sociaux</h3>
            <div class="flex gap-4">
              <a
                v-for="social in socials"
                :key="social.name"
                :href="social.url"
                target="_blank"
                rel="noopener noreferrer"
                class="w-12 h-12 flex items-center justify-center bg-gray-50 border border-gray-200 rounded-xl text-gray-600 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-sm hover:shadow-lg"
                :aria-label="social.name"
              >
                <img :src="social.icon" :alt="social.name" class="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="bg-gray-50 p-7 rounded-xl border border-gray-200 shadow-sm">
          <h3 class="text-2xl font-semibold mb-6 text-gray-900">Envoyez-moi un message</h3>
          <form class="space-y-5" @submit.prevent="handleSubmit">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label for="name" class="block text-sm font-semibold mb-2 text-gray-700">
                  Nom complet *
                </label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  required
                  class="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder-gray-400 text-sm"
                  placeholder="Votre nom"
                />
                <p v-if="errors.name" class="text-red-500 text-xs mt-2 font-medium">
                  {{ errors.name }}
                </p>
              </div>

              <div>
                <label for="email" class="block text-sm font-semibold mb-2 text-gray-700">
                  Email *
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  class="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder-gray-400 text-sm"
                  placeholder="votre@email.com"
                />
                <p v-if="errors.email" class="text-red-500 text-xs mt-2 font-medium">
                  {{ errors.email }}
                </p>
              </div>
            </div>

            <div>
              <label for="subject" class="block text-sm font-semibold mb-2 text-gray-700">
                Sujet *
              </label>
              <input
                id="subject"
                v-model="form.subject"
                type="text"
                required
                class="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder-gray-400 text-sm"
                placeholder="Sujet de votre message"
              />
            </div>

            <div>
              <label for="message" class="block text-sm font-semibold mb-2 text-gray-700">
                Message *
              </label>
              <textarea
                id="message"
                v-model="form.message"
                required
                rows="5"
                class="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder-gray-400 resize-none text-sm"
                placeholder="Décrivez votre projet ou votre question..."
              />
              <p v-if="errors.message" class="text-red-500 text-xs mt-2 font-medium">
                {{ errors.message }}
              </p>
            </div>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full px-6 py-3.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 font-semibold text-base shadow-md hover:shadow-lg"
            >
              <span v-if="isSubmitting" class="flex items-center justify-center gap-2">
                <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                  />
                  <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Envoi en cours...
              </span>
              <span v-else> Envoyer le message </span>
            </button>

            <p
              v-if="submitMessage"
              :class="
                submitSuccess
                  ? 'text-green-600 bg-green-50 border border-green-200'
                  : 'text-red-600 bg-red-50 border border-red-200'
              "
              class="text-center p-3 rounded-lg font-medium mt-4 text-sm"
            >
              {{ submitMessage }}
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ContactSection',
  data() {
    return {
      form: {
        name: '',
        email: '',
        subject: '',
        message: '',
      },
      errors: {},
      isSubmitting: false,
      submitMessage: '',
      submitSuccess: false,
      contactInfo: [
        {
          type: 'email',
          label: 'Email',
          value: 'assoutokenneth8@gmail.com',
          link: 'mailto:assoutokenneth8@gmail.com',
          icon: '/assets/icons/gmail.png',
        },
        {
          type: 'phone',
          label: 'Téléphone',
          value: '+229 01 51 67 74 80',
          link: 'tel:+2290151677480',
          icon: '/assets/icons/phone.svg',
        },
        {
          type: 'location',
          label: 'Localisation',
          value: 'Abomey Calavi, Bénin',
          link: '#',
          icon: '/assets/icons/location.svg',
        },
      ],
      socials: [
        {
          name: 'GitHub',
          url: 'https://github.com',
          icon: '/assets/icons/github.svg',
        },
        {
          name: 'LinkedIn',
          url: 'https://linkedin.com',
          icon: '/assets/icons/linkedin.svg',
        },
        {
          name: 'Twitter',
          url: 'https://twitter.com',
          icon: '/assets/icons/twitter.svg',
        },
      ],
    }
  },
  methods: {
    validateForm() {
      this.errors = {}

      if (this.form.name.length < 1) {
        this.errors.name = 'Le nom doit contenir au moins 2 caractères'
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(this.form.email)) {
        this.errors.email = 'Email invalide'
      }

      if (this.form.message.length < 10) {
        this.errors.message = 'Le message doit contenir au moins 10 caractères'
      }

      return Object.keys(this.errors).length === 0
    },

    async handleSubmit() {
      if (!this.validateForm()) {
        return
      }

      this.isSubmitting = true
      this.submitMessage = ''

      // 🔧 ÉTAPE 1 : Créez d'abord votre formulaire sur Formspree
      // 1. Allez sur https://formspree.io/ et créez un compte gratuit
      // 2. Cliquez sur "New Form"
      // 3. Saisissez votre email : a.kenneth.1000@gmail.com
      // 4. Copiez l'URL d'envoi (ex: https://formspree.io/f/xdovnlrk)
      // 5. Remplacez FORMSPREE_ENDPOINT ci-dessous par votre URL

      // Lien : https://formspree.io/forms/mlgrgrkz/overview
      // Identifiant du formulaire : ligoye3386@fftube.com; Ligoye2025@

      const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mdanaozg'

      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: this.form.name,
            email: this.form.email,
            subject: this.form.subject,
            message: this.form.message,
            _replyto: this.form.email,
            _subject: `[Portfolio] ${this.form.subject}`,
            _format: 'plain',
          }),
        })

        const data = await response.json()

        if (response.ok) {
          this.submitSuccess = true
          this.submitMessage =
            '✅ Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.'

          // Réinitialisation du formulaire
          this.form = {
            name: '',
            email: '',
            subject: '',
            message: '',
          }
        } else {
          // Gestion des erreurs spécifiques
          let errorMessage = 'Une erreur est survenue. '

          if (data.errors) {
            errorMessage += data.errors.map((err) => err.message).join(', ')
          } else if (response.status === 429) {
            errorMessage = 'Trop de tentatives. Veuillez réessayer plus tard.'
          } else {
            errorMessage += `Erreur ${response.status}`
          }

          throw new Error(errorMessage)
        }
      } catch (error) {
        console.error('Erreur Formspree:', error)
        this.submitSuccess = false

        // Messages d'erreur conviviaux
        if (error.message.includes('NetworkError') || error.message.includes('Failed to fetch')) {
          this.submitMessage = '❌ Problème de connexion. Vérifiez votre internet et réessayez.'
        } else if (error.message.includes('429')) {
          this.submitMessage = '❌ Trop de tentatives. Veuillez patienter quelques minutes.'
        } else {
          this.submitMessage =
            '❌ ' + error.message + ' Contactez-moi directement à a.kenneth.1000@gmail.com'
        }
      } finally {
        this.isSubmitting = false

        // Effacer le message après 7 secondes
        setTimeout(() => {
          this.submitMessage = ''
        }, 7000)
      }
      // Test temporaire - à enlever après vérification
      console.log('Données envoyées:', {
        name: this.form.name,
        email: this.form.email,
        subject: this.form.subject,
        message: this.form.message,
      })
    },
  },
}
</script>
