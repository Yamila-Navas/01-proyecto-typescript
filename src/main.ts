import './styles/main.css';
import { navbar } from './components/navbar';
import { footer } from './components/footer';
import { muralViajes, inicializarMuralViajes } from './pages/mural-viajes';


document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<header>
  ${navbar()}
</header>

<main>
  <section id="mural" class="mural-section">
    ${muralViajes()}
  </section>
</main>

<footer>
  ${footer()}
</footer>
`

// Inicializamos el observador después de crear el HTML: Animacion de mi mural de viajes :)
inicializarMuralViajes();