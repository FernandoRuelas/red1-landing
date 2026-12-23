<script setup>
import { whatsapp } from '@/negocio'

// Paisaje: tres lomas dibujadas con funciones, así cada casa se apoya justo en su terreno.
const lejos = (x) => 650 + 30 * Math.sin(x / 170 + 1) + 13 * Math.sin(x / 63)
const medio = (x) => 748 - 100 * Math.exp(-(((x - 1180) / 150) ** 2)) + 13 * Math.sin(x / 95) + 6 * Math.sin(x / 41)
const cerca = (x) => 836 + 14 * Math.sin(x / 140) + 5 * Math.sin(x / 47)
const loma = (f) => {
  let d = 'M0 900'
  for (let x = 0; x <= 1440; x += 16) d += `L${x} ${f(x).toFixed(1)}`
  return `${d}L1440 900Z`
}

// La antena, y de ella sale la señal
const A = { x: 1180, y: 402 }
const base = medio(A.x) + 6
const pata = (lado, y) => A.x + lado * (4 + (15 * (y - A.y)) / (base - A.y))
const niveles = Array.from({ length: 8 }, (_, i) => A.y + 14 + (i * (base - A.y - 14)) / 7)
const celosia = niveles.slice(0, -1).map((y, i) => {
  const l = i % 2 ? 1 : -1
  return `M${pata(l, y)} ${y}L${pata(-l, niveles[i + 1])} ${niveles[i + 1]}M${pata(-1, y)} ${y}H${pata(1, y)}`
}).join('')

const casa = (f, e) => (x) => {
  const y = f(x) + 3
  // Cada casa se enciende cuando la onda la alcanza
  return { x, y, e, t: Math.round(500 + Math.hypot(x - A.x, y - A.y) * 1.25) }
}
const casasMedio = [70, 215, 372, 560, 742, 905, 1012, 1322, 1408].map(casa(medio, 0.8))
const casasCerca = [300, 655, 1090, 1262].map(casa(cerca, 1.25))
</script>

<template>
  <section id="inicio" class="portada">
    <svg class="paisaje" viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <g class="ondas" fill="none" stroke="#fff" stroke-width="3">
        <circle v-for="i in 4" :key="i" :cx="A.x" :cy="A.y" r="1200" vector-effect="non-scaling-stroke" :style="{ '--i': i - 1 }" />
      </g>
      <path :d="loma(lejos)" fill="#b80202" />
      <g stroke="#190c0b" stroke-linecap="round" fill="none">
        <path :d="`M${pata(-1, base)} ${base}L${A.x - 4} ${A.y}M${pata(1, base)} ${base}L${A.x + 4} ${A.y}`" stroke-width="4" />
        <path :d="celosia" stroke-width="2" />
      </g>
      <circle :cx="A.x" :cy="A.y" r="11" fill="#190c0b" />
      <path :d="loma(medio)" fill="#780606" />
      <g v-for="c in casasMedio" :key="c.x" :transform="`translate(${c.x} ${c.y}) scale(${c.e})`">
        <path d="M-20 2V-20L0 -36L20 -20V2Z" fill="#450505" />
        <rect class="luz" x="-6" y="-19" width="12" height="12" :style="{ '--t': c.t + 'ms' }" />
      </g>
      <path :d="loma(cerca)" fill="#190c0b" />
      <g v-for="c in casasCerca" :key="c.x" :transform="`translate(${c.x} ${c.y}) scale(${c.e})`">
        <path d="M-26 3V-20L-4 -36L18 -20H30V3Z" fill="#190c0b" />
        <rect class="luz" x="-14" y="-18" width="9" height="11" :style="{ '--t': c.t + 'ms' }" />
        <rect class="luz" x="2" y="-18" width="9" height="11" :style="{ '--t': c.t + 90 + 'ms' }" />
      </g>
    </svg>

    <div class="portada-texto">
      <h1>Internet donde otros no&nbsp;llegan</h1>
      <p class="guia">Internet ilimitado para comunidades rurales, desde $450 al mes.</p>
      <div class="portada-acciones">
        <a href="#paquetes" class="btn btn-blanco">Ver paquetes</a>
        <a class="btn btn-borde" :href="whatsapp('Hola, me gustaría información sobre el internet de RED1.')" target="_blank" rel="noopener">Preguntar por WhatsApp</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.portada {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: flex-start;
  padding: clamp(112px, 17svh, 190px) var(--margen) 0;
  overflow: hidden;
  background: var(--rojo);
  color: var(--blanco);
}
.paisaje {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.portada-texto {
  position: relative;
  max-width: 100%;
}
h1 {
  font-size: var(--t-display);
  line-height: 0.92;
  max-width: 7.6em;
}
.guia {
  max-width: 30ch;
  margin: 26px 0 32px;
}
.portada-acciones {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
/* La onda sale tres veces y se detiene; las casas quedan encendidas */
.ondas circle {
  opacity: 0;
  transform-origin: 1180px 402px;
  animation: onda 2600ms cubic-bezier(0.2, 0.6, 0.4, 1) calc(400ms + var(--i) * 420ms) 2 both;
}
@keyframes onda {
  from { transform: scale(0.01); opacity: 0.75; }
  to { transform: scale(1); opacity: 0; }
}
.luz {
  fill: #ffe9b8;
  animation: encender 260ms ease var(--t) both;
}
@keyframes encender {
  from { opacity: 0; }
}
/* En pantallas angostas el paisaje baja para no cruzarse con los botones */
@media (max-width: 959px) {
  .portada { min-height: max(100svh, 640px); }
  .paisaje {
    inset: auto 0 0;
    height: 54%;
  }
}
@media (max-width: 599px) {
  .portada { padding-top: 100px; }
  .guia { margin: 18px 0 22px; }
  .portada-acciones .btn { min-height: 52px; padding: 0 20px; }
}
@media (max-width: 374px) {
  .portada { min-height: max(100svh, 720px); }
  h1 { font-size: 39px; }
}
@media (prefers-reduced-motion: reduce) {
  .luz { animation: none; }
  /* Sin movimiento, la señal se queda dibujada */
  .ondas circle {
    animation: none;
    opacity: calc(0.4 - var(--i) * 0.08);
    transform: scale(calc(0.06 + var(--i) * 0.07));
  }
}
</style>
