<script setup>
import { computed, ref } from 'vue'
import { indiceSugerido, paquetes, whatsapp } from '@/negocio'

const lugar = ref('')
const falta = ref(false)
const campo = ref(null)
const mensaje = computed(
  () => `Hola, vivo en ${lugar.value.trim() || '…'} y quiero saber si RED1 llega hasta mi casa. Me interesa el paquete ${paquetes[indiceSugerido.value].nombre}.`
)
function enviar() {
  falta.value = !lugar.value.trim()
  if (falta.value) return campo.value.focus()
  window.open(whatsapp(mensaje.value), '_blank', 'noopener')
}
</script>

<template>
  <section id="cobertura" class="seccion cob">
    <div>
      <h2>¿Llegamos a tu comunidad?</h2>
      <p class="guia">Dinos dónde vives y te confirmamos por WhatsApp si hay señal en tu casa.</p>
      <h3>Para contratar necesitas</h3>
      <ul class="req">
        <li>Estar dentro del área de cobertura</li>
        <li>Electricidad confiable; también sirven paneles solares</li>
        <li>Firmar un contrato con tus datos oficiales</li>
      </ul>
    </div>
    <form class="cob-form" novalidate @submit.prevent="enviar">
      <label for="lugar">Tu localidad, ejido o rancho</label>
      <input id="lugar" ref="campo" v-model="lugar" type="text" autocomplete="address-level2" maxlength="80" :aria-invalid="falta" aria-describedby="lugar-error" @input="falta = false" />
      <p id="lugar-error" class="error" role="alert">{{ falta ? 'Escribe dónde vives para poder revisar.' : '' }}</p>
      <p class="previa-titulo">Así llegará tu mensaje</p>
      <p class="previa">{{ mensaje }}</p>
      <button class="btn btn-rojo" type="submit">Preguntar por WhatsApp</button>
    </form>
  </section>
</template>

<style scoped>
.cob {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 48px clamp(40px, 7vw, 120px);
}
.guia {
  max-width: 36ch;
  margin-top: 22px;
  color: var(--texto);
}
h3 {
  margin: clamp(36px, 5vw, 72px) 0 10px;
  font-size: 20px;
}
.req li {
  padding: 12px 0;
  border-top: 1px solid var(--linea);
}
.cob-form {
  align-self: start;
  display: flex;
  flex-direction: column;
  padding: clamp(24px, 3vw, 48px);
  border-radius: 20px;
  background: var(--papel);
}
label {
  font-size: 20px;
  font-weight: 700;
}
input {
  height: 64px;
  margin-top: 12px;
  padding: 0 20px;
  font-size: 20px;
  border: 2px solid #8d7f7d;
  border-radius: 12px;
  background: var(--blanco);
  transition: border-color 160ms ease;
}
input:focus {
  outline: 0;
  border-color: var(--tinta);
}
input[aria-invalid='true'] { border-color: var(--rojo); }
.error {
  min-height: 28px;
  padding-top: 4px;
  font-size: var(--t-nota);
  font-weight: 600;
  color: var(--rojo-2);
}
.previa-titulo {
  margin-top: 12px;
  font-size: var(--t-nota);
  color: var(--texto);
}
/* El mensaje se arma mientras escribe */
.previa {
  align-self: flex-end;
  max-width: 92%;
  min-height: 112px;
  margin: 8px 0 28px;
  padding: 14px 18px;
  border-radius: 16px 4px 16px 16px;
  background: #d9f7cf;
  overflow-wrap: anywhere;
}
@media (max-width: 859px) {
  .cob { grid-template-columns: minmax(0, 1fr); }
}
</style>
