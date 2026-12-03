
function consultarProcesso() {
    const campo = document.getElementById("numeroProcesso");

    // Remove tudo que não for número
    const numeros = campo.value.replace(/\D/g, "");

    // Verifica se possui exatamente 20 dígitos
    if (numeros.length !== 20) {
        alert("Digite um número de processo válido com 20 dígitos.");
        campo.focus();
        return;
    }

    // Formata o número no padrão CNJ
    const numeroFormatado =
        numeros.substring(0, 7) + "-" +
        numeros.substring(7, 9) + "." +
        numeros.substring(9, 13) + "." +
        numeros.substring(13, 14) + "." +
        numeros.substring(14, 16) + "." +
        numeros.substring(16, 20);

    // Monta a URL de consulta do TRT9
    const url = `https://pje.trt9.jus.br/consultaprocessual/captcha/detalhe-processo/${numeroFormatado}/1`;

    // Abre a consulta em uma nova aba
    window.open(url, "_blank");
}
