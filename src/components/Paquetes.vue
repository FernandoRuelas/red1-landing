<script setup>
import { computed } from 'vue'
import { actividades, indiceSugerido, paquetes, totalMbps, uso, whatsapp } from '@/negocio'

const MAX = 6
const excede = computed(() => totalMbps.value > 30)
const mensaje = (p) => `Hola, me interesa el paquete ${p.nombre} de $${p.precio} al mes. ¿Está disponible en mi zona?`
</script>

<template>
  <section id="paquetes" class="seccion paq">
    <div class="paq-cabeza">
      <div>
        <h2>¿Cuánto internet necesitas?</h2>
        <p class="guia">Suma lo que pasa en tu casa al mismo tiempo y te decimos qué paquete te conviene.</p>
      </div>
      <ul class="usos">
        <li v-for="a in actividades" :key="a.id">
          <span :id="`uso-${a.id}`">{{ a.nombre }}</span>
          <div class="cuenta" role="group" :aria-labelledby="`uso-${a.id}`">
            <button type="button" aria-label="Quitar" :disabled="uso[a.id] === 0" @click="uso[a.id]--">−</button>
            <output>{{ uso[a.id] }}</output>
            <button type="button" aria-label="Agregar" :disabled="uso[a.id] === MAX" @click="uso[a.id]++">+</button>
          </div>
        </li>
      </ul>
    </div>

    <p class="total" aria-live="polite">
      <template v-if="excede">Usas más de 30 Mbps a la vez. Escríbenos y vemos la mejor opción.</template>
      <template v-else>Usas cerca de <b>{{ totalMbps }} Mbps</b> a la vez. Te conviene <b>{{ paquetes[indiceSugerido].nombre }}</b>.</template>
    </p>

    <!-- Cada tramo del medidor mide 10 Mbps y termina sobre su paquete -->
    <div class="medidor" aria-hidden="true">
      <span class="lleno" :style="{ transform: `scaleX(${Math.min(totalMbps, 30) / 30})` }"></span>
      <i></i><i></i>
    </div>

    <div class="planes" :style="{ '--n': indiceSugerido }">
      <span class="marca" aria-hidden="true"></span>
      <article v-for="(p, i) in paquetes" :key="p.nombre" class="plan" :class="{ sugerido: i === indiceSugerido }">
        <h3>{{ p.nombre }}</h3>
        <p class="precio ancha">${{ p.precio }}<small>al mes</small></p>
        <p class="vel">{{ p.mbps }} Mbps</p>
        <p class="para">{{ p.para }}</p>
        <a class="btn" :href="whatsapp(mensaje(p))" target="_blank" rel="noopener" :aria-label="`Contratar ${p.nombre} por WhatsApp`">Contratar</a>
      </article>
    </div>
    <p class="nota">
      El consumo es aproximado y los precios son de referencia: pueden cambiar según tu zona. La instalación se cotiza según la distancia y el terreno, y dentro
      del área de cobertura puedes pagarla en 12 mensualidades.
    </p>
  </section>
</template>

<style scoped>
.paq {
  background: var(--tinta);
  color: var(--blanco);
  padding-top: clamp(64px, 8vw, 120px);
}
.paq-cabeza {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 40px clamp(40px, 7vw, 120px);
  align-items: end;
}
.guia {
  max-width: 40ch;
  margin-top: 22px;
  color: #d9cccb;
}
.usos li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 0;
  font-weight: 600;
  border-bottom: 1px solid #453230;
}
.cuenta {
  display: flex;
  align-items: center;
}
.cuenta button {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: var(--tinta-2);
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  transition: transform 140ms var(--ease-out), background-color 140ms ease, opacity 140ms ease;
}
.cuenta button:active { transform: scale(0.92); }
.cuenta button:disabled { opacity: 0.35; cursor: default; }
.cuenta output {
  width: 44px;
  text-align: center;
  font-size: 20px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}
.total {
  margin: clamp(48px, 6vw, 88px) 0 18px;
  font-size: var(--t-sub);
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}
.medidor {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  height: 14px;
  border-radius: 7px;
  overflow: hidden;
  background: var(--tinta-2);
}
.lleno {
  position: absolute;
  inset: 0;
  background: var(--blanco);
  transform-origin: left;
  transition: transform 320ms var(--ease-out);
}
.medidor i {
  position: relative;
  border-right: 4px solid var(--tinta);
}
.planes {
  --hueco: 20px;
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--hueco);
  margin-top: 20px;
}
/* Un solo recuadro rojo que viaja al paquete sugerido */
.marca {
  position: absolute;
  inset: 0 auto 0 0;
  width: calc((100% - 2 * var(--hueco)) / 3);
  border-radius: 20px;
  background: var(--rojo);
  transform: translateX(calc(var(--n) * (100% + var(--hueco))));
  transition: transform 380ms var(--ease-in-out);
}
.plan {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: clamp(24px, 2.4vw, 40px);
  border-radius: 20px;
  box-shadow: inset 0 0 0 1px #453230;
}
.plan h3 {
  font-size: 20px;
  font-weight: 700;
}
.precio {
  margin: 18px 0 14px;
  font-size: clamp(52px, 6.4vw, 104px);
  font-variant-numeric: tabular-nums;
}
.precio small {
  margin-left: 10px;
  font-size: 16px;
  font-weight: 600;
  font-stretch: 100%;
  letter-spacing: 0;
}
.vel {
  font-size: 20px;
  font-weight: 700;
}
.para {
  margin: 6px 0 28px;
  max-width: 30ch;
}
.plan .btn {
  margin-top: auto;
  background: var(--tinta-2);
  color: var(--blanco);
}
.plan.sugerido .btn {
  background: var(--blanco);
  color: var(--tinta);
}
.nota {
  max-width: 82ch;
  margin-top: 28px;
  font-size: var(--t-nota);
  color: #c3b4b2;
}
@media (max-width: 859px) {
  .paq-cabeza { grid-template-columns: minmax(0, 1fr); }
  .planes {
    --hueco: 12px;
    grid-template-columns: minmax(0, 1fr);
    grid-auto-rows: 1fr;
  }
  .marca {
    inset: 0 0 auto;
    width: 100%;
    height: calc((100% - 2 * var(--hueco)) / 3);
    transform: translateY(calc(var(--n) * (100% + var(--hueco))));
  }
  .precio { margin: 10px 0 8px; }
  .para { margin-bottom: 20px; }
}
@media (hover: hover) and (pointer: fine) {
  .cuenta button:not(:disabled):hover { background: #4a322f; }
  .plan .btn:hover { background: #4a322f; }
  .plan.sugerido .btn:hover { background: #ffe3e0; }
}
@media (prefers-reduced-motion: reduce) {
  .marca, .lleno, .cuenta button { transition: none; }
}
</style>
