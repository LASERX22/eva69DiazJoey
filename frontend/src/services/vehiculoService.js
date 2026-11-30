const URL = 'http://localhost:3000/vehiculo'

export async function getVehiculos() {
    const res = await fetch(URL)
    if (!res.ok) throw new Error('No se pudo obtener los vehiculos')
    return res.json()
}

export async function postVehiculo(placa, propietario, marca, fabricacion) {
    const res = await fetch(URL, {
        method: "POST",
        headers: "Content-Type : application/json",
        body: JSON.stringify({placa, propietario, marca, fabricacion, valorComercial, impuesto, codigo})
    })
}