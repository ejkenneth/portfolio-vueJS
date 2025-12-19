<template>
  <main>
    <AboutSection />
    <CompetenceSection />
    <EducationSection />
  </main>
</template>

<script>
import AboutSection from '../components/AboutSection.vue'
import CompetenceSection from '../components/CompetenceSection.vue'
import EducationSection from '../components/EducationSection.vue'

export default {
  name: 'AboutView',
  components: {
    AboutSection,
    CompetenceSection,
    EducationSection,
  },
}
</script>
