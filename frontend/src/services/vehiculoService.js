const URL = 'http://localhost:3000/vehiculo'

export async function getVehiculos() {
    const res = await fetch(URL)
    if (!res.ok) throw new Error('No se pudo obtener los vehiculos')
    return res.json()
}