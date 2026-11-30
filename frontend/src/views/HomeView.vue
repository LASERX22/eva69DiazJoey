<script setup>
import { onMounted, ref } from 'vue';
import { getVehiculos, postVehiculo } from '@/services/vehiculoService';
const vehiculos = ref([])
const error = ref(Null)
const loading = ref(false)

const placa = ref('')
const propietario = ref('')
const marca = ref('')
const fabricacion = 0
const valorComercial = 0
const impuesto = if(fabricacion < 2010){
  
} valorComercial + (valorComercial * 0.025)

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

async function cargar() {
  if( !placa.value.trim() || !propietario.value.trim() || !marca.value.trim() || (fabricacion !==0 && fabricacion.lenght !== 4) || valorComercial.value || impuesto.value.trim() || codigo.value.trim()) return

  try {
    const nuevo = await postVehiculo()
  } catch (e) {
    error.value = e.message
  }
}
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
