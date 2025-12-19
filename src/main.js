import { createApp } from 'vue'
// import { createRouter, createWebHistory } from 'vue-router'
import './style.css'
import router from './router'
import App from './App.vue'

// const router = createRouter({
//   history: createWebHistory(),
//   routes: [
//     {
//       path: '/',
//       name: 'HomeView',
//       component: HomeView,
//     },
//   ],
//   scrollBehavior(to) {
//     if (to.hash) {
//       return {
//         el: to.hash,
//         behavior: 'smooth',
//       }
//     }
//     return { top: 0 }
//   },
// })

const app = createApp(App)
app.use(router)
app.mount('#app')
