<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Encabezado from './components/Encabezado.vue'
import Portada from './components/Portada.vue'
import Paquetes from './components/Paquetes.vue'
import Cobertura from './components/Cobertura.vue'
import Servicio from './components/Servicio.vue'
import Nosotros from './components/Nosotros.vue'
import Contacto from './components/Contacto.vue'
import { whatsapp } from './negocio'

// En celular, WhatsApp queda a la mano entre la portada y el contacto
const barra = ref(false)
let io
onMounted(() => {
  const vistos = new Set()
  io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? vistos.add(e.target.id) : vistos.delete(e.target.id)))
    barra.value = vistos.size === 0
  })
  ;['inicio', 'cobertura', 'contacto'].forEach((id) => io.observe(document.getElementById(id)))
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <a class="saltar" href="#paquetes">Ir a los paquetes</a>
  <Encabezado />
  <main>
    <Portada />
    <Paquetes />
    <Cobertura />
    <Servicio />
    <Nosotros />
    <Contacto />
  </main>
  <div class="barra-wa" :class="{ visible: barra }" :inert="!barra">
    <a class="btn btn-rojo" :href="whatsapp('Hola, me gustaría información sobre el internet de RED1.')" target="_blank" rel="noopener">Preguntar por WhatsApp</a>
  </div>
</template>
