<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import logoBlanco from '@/assets/logo-red1-blanco.webp'
import { CORREO, estadoHorario, TELEFONO, whatsapp } from '@/negocio'

const estado = ref(estadoHorario())
let reloj
onMounted(() => (reloj = setInterval(() => (estado.value = estadoHorario()), 60000)))
onBeforeUnmount(() => clearInterval(reloj))
</script>

<template>
  <section id="contacto" class="seccion con">
    <svg class="arcos" viewBox="0 0 600 600" aria-hidden="true" fill="none" stroke="#c40000" stroke-width="44">
      <circle cx="600" cy="300" r="120" /><circle cx="600" cy="300" r="230" /><circle cx="600" cy="300" r="340" /><circle cx="600" cy="300" r="450" />
    </svg>
    <h2>Conecta tu casa con RED1</h2>
    <a class="btn btn-blanco" :href="whatsapp('Hola, me gustaría contratar el internet de RED1.')" target="_blank" rel="noopener">Escribir por WhatsApp</a>
    <ul>
      <li><span>Teléfono</span><a :href="TELEFONO.href">{{ TELEFONO.texto }}</a></li>
      <li><span>Correo</span><a :href="`mailto:${CORREO}`">{{ CORREO }}</a></li>
      <li>
        <span>Horario</span>
        <p>Lunes a viernes, 9:00 a 18:00<br />Sábados, 9:00 a 14:00</p>
        <p class="estado"><i :class="{ abierto: estado.abierto }" aria-hidden="true"></i>{{ estado.texto }}</p>
      </li>
    </ul>
  </section>
  <footer>
    <img :src="logoBlanco" alt="RED1" height="30" />
    <a href="/docs/terminos-condiciones.pdf" target="_blank" rel="noopener">Términos y condiciones (PDF)</a>
    <p>© {{ new Date().getFullYear() }} RED1</p>
  </footer>
</template>

<style scoped>
.con {
  position: relative;
  overflow: hidden;
  background: var(--rojo);
  color: var(--blanco);
}
.con > :not(.arcos) { position: relative; }
.arcos {
  position: absolute;
  right: 0;
  top: 50%;
  height: 130%;
  max-width: none;
  transform: translateY(-50%);
}
h2 {
  max-width: 9em;
  font-size: clamp(42px, 7vw, 112px);
  line-height: 0.92;
}
.btn { margin: 36px 0 clamp(56px, 7vw, 104px); }
ul {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
}
li {
  padding-top: 18px;
  border-top: 2px solid var(--blanco);
}
li span {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
}
li a {
  display: inline-block;
  padding: 8px 0;
  font-size: clamp(20px, 1.9vw, 28px);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
  overflow-wrap: anywhere;
}
.estado {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 12px;
  font-weight: 700;
}
.estado i {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 2px var(--blanco);
}
.estado i.abierto { background: var(--blanco); }
footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 40px;
  padding: 32px var(--margen);
  background: var(--tinta);
  color: var(--blanco);
  font-size: var(--t-nota);
}
footer img { height: 30px; width: auto; }
footer a { padding: 12px 0; text-underline-offset: 4px; }
footer p { margin-left: auto; }
@media (max-width: 859px) {
  ul { grid-template-columns: minmax(0, 1fr); }
}
@media (hover: hover) and (pointer: fine) {
  li a:hover { text-decoration-thickness: 4px; }
}
</style>
