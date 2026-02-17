function generarTiquete() {
    // 1. Captura de Datos
    const id = document.getElementById('id').value;
    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const email = document.getElementById('email').value;
    const edad = parseInt(document.getElementById('edad').value);
    const origen = document.getElementById('origen').value;
    const destino = document.getElementById('destino').value;
    const peso = parseFloat(document.getElementById('peso').value) || 0;
    const nacionalidad = document.getElementById('nacionalidad').value;
    const esEmbarazada = document.getElementById('embarazo').checked;
    const box = document.getElementById('resultado');

    // 2. Definición de Trayectos (Precios y Kilos diferenciados)
    const rutas = {
        "Bogotá-Leticia": { precio: 450000, kiloExtra: 20000 },
        "Bogotá-Medellin": { precio: 150000, kiloExtra: 8000 },
        "Bogotá-Cali": { precio: 200000, kiloExtra: 10000 }
    };

    const rutaKey = origen + "-" + destino;
    if (!rutas[rutaKey] || isNaN(edad) || !nombre) {
        alert("Por favor complete los datos obligatorios");
        return;
    }

    const vuelo = rutas[rutaKey];

    // --- OPERACIONES MATEMÁTICAS ---

    // A. Regla Embarazo: Solo paga el 10% del precio del viaje
    let precioViaje = esEmbarazada ? (vuelo.precio * 0.10) : vuelo.precio;

    // B. Tarifa Aeroportuaria: 20% sobre el precio del viaje
    const tarifaAero = precioViaje * 0.20;

    // C. Regla Equipaje: Límite 20kg y exención por edad (<5 o >70)
    let costoEquipaje = 0;
    if (peso > 20) {
        if (edad >= 5 && edad <= 70) {
            costoEquipaje = (peso - 20) * vuelo.kiloExtra;
        }
    }

    // D. Totalización en Pesos
    const totalCOP = precioViaje + tarifaAero + costoEquipaje;

    // E. Conversión de Moneda (USD=4000, EUR=4300)
    let totalFinal = totalCOP;
    let moneda = "COP";
    if (nacionalidad === "USD") { totalFinal = totalCOP / 4000; moneda = "USD"; }
    else if (nacionalidad === "EUR") { totalFinal = totalCOP / 4300; moneda = "EUR"; }

    // 3. Mostrar Resultado
    box.style.display = "block";
    box.innerHTML = "<h3>RESUMEN DE COBRO LATAM</h3>" +
        "<p><b>Pasajero:</b> " + nombre + " " + apellido + " (ID: " + id + ")</p>" +
        "<p><b>Email:</b> " + email + "</p>" +
        "<hr>" +
        "Precio Base: " + totalFinal.toLocaleString() + " " + moneda + "<br>" +
        "Tarifa Aero (20%): Incluida<br>" +
        "Recargo Equipaje: " + (costoEquipaje > 0 ? "Cobrado" : "Exento/Normal") +
        "<h2 style='color:#e6192e'>TOTAL A PAGAR: " + totalFinal.toLocaleString() + " " + moneda + "</h2>";
}
