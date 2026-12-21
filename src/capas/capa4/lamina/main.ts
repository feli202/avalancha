import '@fontsource/space-grotesk/latin-400.css'
import '@fontsource/space-grotesk/latin-500.css'
import '@fontsource/space-grotesk/latin-600.css'
import '@fontsource/space-grotesk/latin-700.css'
import '../../../ui/hielo.css'
import '../render/vacio.css'
import { mount } from 'svelte'
import Lamina from './Lamina.svelte'

mount(Lamina, { target: document.getElementById('app')! })
