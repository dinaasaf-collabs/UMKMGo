import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { IonicVue } from '@ionic/vue'

/* Core CSS */
import '@ionic/vue/css/core.css'

/* Ionic CSS */
import '@ionic/vue/css/normalize.css'
import '@ionic/vue/css/structure.css'
import '@ionic/vue/css/typography.css'

/* Optional CSS */
import '@ionic/vue/css/padding.css'
import '@ionic/vue/css/float-elements.css'
import '@ionic/vue/css/text-alignment.css'
import '@ionic/vue/css/text-transformation.css'
import '@ionic/vue/css/flex-utils.css'
import '@ionic/vue/css/display.css'

/* Dark Mode */
// import '@ionic/vue/css/palettes/dark.system.css'

/* Theme */
import './theme/variables.css'

/* Local Database Service (IndexedDB) */
import { initIndexedDB } from './services/indexeddb'

const app = createApp(App)

app
  .use(IonicVue)
  .use(router)

router.isReady().then(async () => {
  try {
    // Inisialisasi IndexedDB lokal pada startup
    await initIndexedDB()
    console.log('IndexedDB UMKMGo siap digunakan.')
  } catch (error) {
    console.error('Inisialisasi IndexedDB gagal:', error)
  }

  app.mount('#app')
  console.log('UMKMGo berhasil dijalankan')
})