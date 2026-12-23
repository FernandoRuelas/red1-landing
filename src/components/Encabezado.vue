<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import logo from '@/assets/logo-red1.webp'
import logoBlanco from '@/assets/logo-red1-blanco.webp'
import { whatsapp } from '@/negocio'

const enlaces = [
  ['#paquetes', 'Paquetes'],
  ['#cobertura', 'Cobertura'],
  ['#servicio', 'Servicio'],
  ['#nosotros', 'Nosotros'],
  ['#contacto', 'Contacto'],
]
const solido = ref(false)
const menu = ref(false)
const boton = ref(null)
let io

function tecla(e) {
  if (e.key === 'Escape' && menu.value) {
    menu.value = false
    nextTick(() => boton.value.focus())
  }
}
onMounted(() => {
  // Sobre la portada roja el encabezado es transparente
  io = new IntersectionObserver(([e]) => (solido.value = !e.isIntersecting), { rootMargin: '-72px 0px 0px' })
  io.observe(document.getElementById('inicio'))
  window.addEventListener('keydown', tecla)
})
onBeforeUnmount(() => {
  io?.disconnect()
  window.removeEventListener('keydown', tecla)
})
</script>

<template>
  <header class="enc" :class="{ solido: solido || menu }">
    <a href="#inicio" class="enc-logo" aria-label="RED1, ir al inicio" @click="menu = false">
      <img :src="logoBlanco" alt="" class="blanco" width="104" height="36" />
      <img :src="logo" alt="" class="color" width="104" height="36" />
    </a>
    <nav class="enc-nav" aria-label="Secciones">
      <a v-for="[h, t] in enlaces" :key="h" :href="h">{{ t }}</a>
    </nav>
    <a class="btn enc-wa" :href="whatsapp('Hola, me gustaría información sobre el internet de RED1.')" target="_blank" rel="noopener">WhatsApp</a>
    <button ref="boton" type="button" class="enc-menu" :aria-expanded="menu" aria-controls="menu" @click="menu = !menu">{{ menu ? 'Cerrar' : 'Menú' }}</button>
    <Transition name="menu">
      <nav v-if="menu" id="menu" class="hoja" aria-label="Secciones">
        <a v-for="[h, t] in enlaces" :key="h" :href="h" class="ancha" @click="menu = false">{{ t }}</a>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.enc {
  position: fixed;
  inset: 0 0 auto;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 24px;
  height: 72px;
  padding: 0 var(--margen);
  color: var(--blanco);
  transition: background-color 200ms ease, color 200ms ease;
}
.enc.solido {
  background: var(--blanco);
  color: var(--tinta);
  box-shadow: 0 1px 0 var(--linea);
}
.enc-logo {
  position: relative;
  margin-right: auto;
  padding: 6px 0;
}
.enc-logo img {
  height: 34px;
  width: auto;
  transition: opacity 200ms ease;
}
.enc-logo .color {
  position: absolute;
  inset: 6px auto auto 0;
  opacity: 0;
}
.solido .color { opacity: 1; }
.solido .blanco { opacity: 0; }
.enc-nav {
  display: flex;
  gap: 4px;
}
.enc-nav a {
  position: relative;
  padding: 12px;
  font-weight: 600;
  font-size: var(--t-nota);
  text-decoration: none;
}
.enc-nav a::after {
  content: '';
  position: absolute;
  inset: auto 12px 8px;
  height: 2px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 220ms var(--ease-out);
}
.enc-wa {
  min-height: 44px;
  padding: 0 20px;
  background: var(--blanco);
  color: var(--tinta);
}
.solido .enc-wa {
  background: var(--rojo);
  color: var(--blanco);
}
.enc-menu {
  display: none;
  min-height: 44px;
  padding: 0 0 0 16px;
  background: none;
  border: 0;
  font-weight: 700;
}
.hoja {
  position: fixed;
  inset: 72px 0 0;
  display: flex;
  flex-direction: column;
  padding: 20px var(--margen);
  background: var(--blanco);
}
.hoja a {
  padding: 16px 0;
  font-size: 36px;
  text-decoration: none;
  border-bottom: 1px solid var(--linea);
}
.menu-enter-active { transition: opacity 180ms ease, transform 220ms var(--ease-out); }
.menu-leave-active { transition: opacity 120ms ease; }
.menu-enter-from { opacity: 0; transform: translateY(-8px); }
.menu-leave-to { opacity: 0; }
@media (max-width: 959px) {
  .enc-nav, .enc-wa { display: none; }
  .enc-menu { display: block; }
}
@media (hover: hover) and (pointer: fine) {
  .enc-nav a:hover::after { transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .menu-enter-from { transform: none; }
  .enc-nav a::after { transition: none; }
}
</style>
