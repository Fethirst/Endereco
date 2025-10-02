const form = document.getElementById("formulario");
const cep = document.getElementById("cep");
const logradouro = document.getElementById("logradouro");
const numero = document.getElementById("numero");
const uf = document.getElementById("uf");

// Máscara automática do CEP
cep.addEventListener("input", () => {
    let valor = cep.value.replace(/\D/g, ""); // Só dígitos
    valor = valor.replace(/^(\d{5})(\d{0,3})/, "$1-$2"); // coloca hífen depois de 5 dígitos
    cep.value = valor;
});

// UF maiúsculo
uf.addEventListener("input", () => {
    uf.value = uf.value.toUpperCase();
});

// Validando formulário
form.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita envio

    // Validar CEP
    if (cep.value.length !== 9) {
        alert("CEP incompleto");
        cep.focus();
        return;
    }

    // Validar logradouro
    if (logradouro.value.trim().length < 5) {
        alert("Logradouro deve conter pelo menos 5 caracteres.");
        logradouro.focus();
        return;
    }

    // Validar número
    const regexNumero = /^\d+$/;
    if (!regexNumero.test(numero.value)) {
        alert("Número deve conter apenas dígitos.");
        numero.focus();
        return;
    }

    alert("Formulário enviado com sucesso!");
});