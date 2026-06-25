const taxas = {
    BRL: {
        USD: 0.18,
        EUR: 0.16
    },
    USD: {
        BRL: 5.50,
        EUR: 0.91
    },
    EUR: {
        BRL: 6.05,
        USD: 1.10
    }
};

document.getElementById("converter").addEventListener("click", () => {

    const valor = Number(document.getElementById("valor").value);

    const origem = document.getElementById("moedaOrigem").value;

    const destino = document.getElementById("moedaDestino").value;

    if(origem === destino){
        document.getElementById("resultado").innerText =
        `Resultado: ${valor.toFixed(2)} ${destino}`;
        return;
    }

    const convertido = valor * taxas[origem][destino];

    document.getElementById("resultado").innerText =
    `Resultado: ${convertido.toFixed(2)} ${destino}`;
});