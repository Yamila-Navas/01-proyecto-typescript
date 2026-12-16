import './styles/main.css';
import { navbar } from './components/navbar';
import { footer } from './components/footer';
import { muralViajes, inicializarMuralViajes } from './pages/mural-viajes';
import { formularioViaje, inicializarFormularioViaje } from './components/formulario-viaje';
import { actualizarListaDeViajes, actualizarEstadoDeViajes } from './components/lista-viajes';
import {viajes} from './utils/registrar-viajes'
//import type { Viaje } from './models/viaje.ts'


document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<header>
  ${navbar()}
</header>

<main>
  <section id="mural" class="mural-section">
    ${muralViajes()}
    ${formularioViaje()}
    
    <div id="seccionListaDeViajes" class="seccionListaDeViajes"></div>
  </section>
</main>

<footer>
  ${footer()}
</footer>
`
//pruebo cuando la lista esta vacia
//const viajesListaVacia: Viaje[] = []

inicializarMuralViajes();
inicializarFormularioViaje();
actualizarListaDeViajes(viajes)
actualizarEstadoDeViajes()