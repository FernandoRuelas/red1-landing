<script setup>
import foto from '@/assets/familia.webp'
</script>

<template>
  <section id="nosotros" class="seccion nos">
    <img :src="foto" alt="Una familia usa una computadora y un celular en su sala" width="864" height="566" loading="lazy" />
    <div class="nos-texto">
      <h2>La señal no debería depender de dónde vives</h2>
      <p class="guia">
        RED1 la fundaron personas que conocen de primera mano lo que es vivir en una zona rural. Vimos a familias, estudiantes y emprendedores quedarse fuera
        del mundo digital solo por su ubicación.
      </p>
      <p>
        Por eso llevamos internet a donde las grandes compañías no lo ven rentable. Conocemos a nuestros clientes por su nombre y entendemos lo que necesitan.
      </p>
      <dl>
        <dt>Misión</dt>
        <dd>Dar conectividad confiable, segura y accesible a las comunidades rurales, e impulsar su desarrollo digital y económico.</dd>
        <dt>Visión</dt>
        <dd>Conectar cada rincón del país, para que la conectividad sea un derecho y no un privilegio.</dd>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.nos {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 48px clamp(40px, 7vw, 120px);
  align-items: start;
  background: var(--papel);
}
img {
  position: sticky;
  top: 104px;
  width: 100%;
  height: auto;
  aspect-ratio: 5 / 4;
  object-fit: cover;
  object-position: 60% center;
  border-radius: 20px;
}
h2 { font-size: clamp(34px, 4.3vw, 66px); }
.guia { margin: 28px 0 18px; }
.nos-texto > p { max-width: 58ch; }
dl {
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr);
  margin-top: clamp(32px, 4vw, 56px);
}
dt, dd {
  padding: 18px 0;
  border-top: 1px solid #cfc8c7;
}
dt { font-weight: 700; }
dd { color: var(--texto); }
@media (max-width: 859px) {
  .nos { grid-template-columns: minmax(0, 1fr); }
  img { position: static; aspect-ratio: 3 / 2; }
}
</style>
