<script setup>
import { onMounted, ref } from 'vue';
import { getVehiculos } from '@/services/vehiculoService';
const vehiculos = ref([])
const error = ref(Null)
const loading = ref(false)

onMounted(async () => {
  loading.value = true
  try {
    vehiculos.value = await getVehiculos()
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <main>
    <header>
      <h1> Sistema de matricula vehicular </h1>
    </header>

    <h2> Listado de Vehiculos </h2>
    <p v-if="loading">Cargando...</p>
    <p v-else-if="error">{{ error }}</p>

    <ul v-else>
      <li v-for="vehiculo in vehiculos">
        <strong>{{ vehiculo.placa }} - {{ vehiculo.propietario }} - {{ vehiculo.marca }}</strong> - 
        {{ vehiculo.valorCOmercial }} - {{ vehiculo.impuesto }} - {{ vehiculo.codigo }}
      </li>
    </ul>
  </main>
</template>
