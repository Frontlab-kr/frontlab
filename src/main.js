import { createApp } from 'vue'
import App from './App.vue'
import 'lenis/dist/lenis.css'
import './style.css'
import { initAnalytics } from './analytics'
import { initChannelTalk } from './channelTalk'

initAnalytics()
initChannelTalk()
createApp(App).mount('#app')
