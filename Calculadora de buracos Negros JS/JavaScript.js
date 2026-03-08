const energiaInput = document.getElementById("energia");
const resultadoOutput = document.getElementById("resultado");

const c = 299792458;
const massaSolar = 1.989e30;

function calcular() {
    const energia = Number(energiaInput.value);

    const massa = energia / (c * c);
    const massasSolares = massa / massaSolar;

    let tipo = "";

    if (massasSolares < 1) {
        tipo = "Micro / Primordial";
    } 
    else if (massasSolares <= 100) {
        tipo = "Buraco negro estelar";
    } 
    else if (massasSolares <= 100000) {
        tipo = "Buraco negro intermediário";
    } 
    else {
        tipo = "Buraco negro supermassivo";
    }

    resultadoOutput.textContent =
        "Resultado: " + massa.toExponential(3) + " kg (" +
        massasSolares.toFixed(2) + " massas solares) - Tipo: " + tipo;
}