import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import { initTheme, uiMessages } from '@thekestongroup/ui'
import App from './App.vue'
import './style.css'

const i18n = createI18n({ legacy: false, locale: 'en', fallbackLocale: 'en', messages: uiMessages })
// Light, dark or the device's setting: the person's saved choice (Footer).
initTheme()
createApp(App).use(i18n).mount('#app')
