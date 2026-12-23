<script setup>
const puntos = [
  ['Técnicos en tu zona', 'Si algo falla lo revisamos desde el sistema y, si hace falta, agendamos una visita.'],
  ['Días sin servicio, bonificados', 'Si una falla tarda en resolverse, descontamos esos días de tu factura.'],
  ['Estaciones base modernas', 'Tu casa se conecta a una de nuestras estaciones para que la conexión sea estable.'],
  ['Permisos federales', 'Operamos con permisos oficiales del Gobierno Federal.'],
]
</script>

<template>
  <section id="servicio" class="seccion serv">
    <h2>Un servicio que responde</h2>
    <dl>
      <div v-for="[t, d] in puntos" :key="t">
        <dt class="ancha">{{ t }}</dt>
        <dd>{{ d }}</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.serv {
  padding-top: 0;
  scroll-margin-top: 48px;
}
dl { margin-top: clamp(36px, 5vw, 72px); }
dl div {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 8px clamp(40px, 7vw, 120px);
  align-items: baseline;
  padding: clamp(22px, 2.6vw, 40px) 0;
  border-top: 2px solid var(--tinta);
}
dt {
  font-size: clamp(24px, 2.7vw, 42px);
  line-height: 1.05;
}
dd {
  max-width: 46ch;
  font-size: var(--t-guia);
  line-height: 1.45;
  color: var(--texto);
}
@media (max-width: 859px) {
  dl div { grid-template-columns: minmax(0, 1fr); }
}
</style>
