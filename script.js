document.addEventListener('DOMContentLoaded', function() {
    
    const pesoInput = document.getElementById('peso');
    const alturaInput = document.getElementById('altura');
    const calcularBtn = document.getElementById('calcular-btn');
    const resultadoDiv = document.getElementById('resultado');

    calcularBtn.addEventListener('click', function() {
        const peso = parseFloat(pesoInput.value);
        const altura = parseFloat(alturaInput.value);

        // Validação das entradas
        if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
            resultadoDiv.style.display = 'block';
            resultadoDiv.innerHTML = `<p class="cor-erro">Por favor, insira valores válidos para peso e altura.</p>`;
            return; // Para a execução da função
        }

        // Cálculo do IMC
        const imc = peso / (altura * altura);
        const imcFormatado = imc.toFixed(2); // Formata para 2 casas decimais

        let classificacao = '';
        let classeCor = '';

        // IMC
        if (imc < 18.5) {
            classificacao = 'Abaixo do peso';
            classeCor = 'cor-abaixo';
        } else if (imc <= 24.9) {
            classificacao = 'Peso normal';
            classeCor = 'cor-normal';
        } else if (imc <= 29.9) {
            classificacao = 'Sobrepeso';
            classeCor = 'cor-sobrepeso';
        } else if (imc <= 34.9) {
            classificacao = 'Obesidade grau I';
            classeCor = 'cor-obesidade1';
        } else if (imc <= 39.9) {
            classificacao = 'Obesidade grau II';
            classeCor = 'cor-obesidade2';
        } else {
            classificacao = 'Obesidade grau III (mórbida)';
            classeCor = 'cor-obesidade3';
        }

        // Exibe o resultado na tela
        resultadoDiv.style.display = 'block';
        resultadoDiv.innerHTML = `
            <h3>Seu IMC é ${imcFormatado}</h3>
            <p>Classificação: <strong class="${classeCor}">${classificacao}</strong></p>
        `;
    });
});