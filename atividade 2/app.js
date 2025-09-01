const express = require('express');
const app = express();
const PORT = 8081;

app.get("/calculadora", (req, res) => {

app.get("/calculadora", (req, res) => {
    try {
        const { operacao, numUm, numDois } = req.query;


        if (!operacao || !numUm || !numDois) {
            return res.status(400).send("Parâmetros obrigatórios: operacao, numUm e numDois");
        }

        const numero1 = parseFloat(numUm);
        const numero2 = parseFloat(numDois);

        if (isNaN(numero1) || isNaN(numero2)) {
            return res.status(400).send("numUm e numDois devem ser números válidos!");
        }

        let resultado;

        switch (operacao) {
            case "soma":
                resultado = numero1 + numero2;
                break;
            case "subtracao":
                resultado = numero1 - numero2;
                break;
            case "multiplicacao":
                resultado = numero1 * numero2;
                break;
            case "divisao":
                if (numero2 === 0) {
                    return res.status(400).send("Erro: divisão por zero não é permitida!");
                }
                resultado = numero1 / numero2;
                break;
            default:
                return res.status(400).send("Operação inválida! Use: soma, subtracao, multiplicacao ou divisao.");
        }

        res.status(200).send(Resultado: ${resultado});

    } catch (error) {
        console.error("Erro ao processar a calculadora:", error);
        res.status(500).send("Erro interno do servidor!");
    }
});



    
});


app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});