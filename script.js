const apiKey = 'v6_1234567890abcdef12345678';
const apiURL = `https://v6.exchangerate-api.com/v6/de3333dce0f113fb4815431c/latest/USD`;

async function convertir() {
    const monto = document.getElementById("monto").value;
    const div = document.getElementById("resultados");

    if (!monto) {
        div.innerHTML = "<p>Ingresa un monto válido.</p>";
        return;
    }

    try {
        const respuesta = await fetch(apiURL);
        const datos = await respuesta.json();

        div.innerHTML = `
            <p>Guaraní (PYG): ${(monto * datos.conversion_rates.PYG).toLocaleString()}</p>
            <p>Peso Argentino (ARS): ${(monto * datos.conversion_rates.ARS).toLocaleString()}</p>
            <p>Real Brasileño (BRL): ${(monto * datos.conversion_rates.BRL).toLocaleString()}</p>
        `;
    } catch (error) {
        div.innerHTML = "No se pudieron cargar los datos.";
    }
}
