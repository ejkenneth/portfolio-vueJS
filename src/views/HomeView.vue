<template>
  <main>
    <HeroSection />
    <AccueilSection />
    <ExperienceSection />
    <ServiceSection />
  </main>
</template>

<script>
import HeroSection from '../components/HeroSection.vue'
import AccueilSection from '../components/AccueilSection.vue'
import ExperienceSection from '../components/ExperienceSection.vue'
import ServiceSection from '../components/ServiceSection.vue'

export default {
  name: 'HomeView',
  components: {
    HeroSection,
    AccueilSection,
    ExperienceSection,
    ServiceSection,
  },
}
</script>
