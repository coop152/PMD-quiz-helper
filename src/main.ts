import { mount } from 'svelte'
import './app.css'
import App from './App.svelte'
import { startIntegerScaling } from './lib/scale'

startIntegerScaling()

const app = mount(App, {
  target: document.getElementById('app')!,
})

export default app
