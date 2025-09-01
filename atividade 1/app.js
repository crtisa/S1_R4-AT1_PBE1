const express = require('express');
const app = express();
const PORT = 8081;

//adição
app.get("/adicao/:numUm/:numDois/", (req, res) => {
    try {
        const {numUm, numDois} = req.params;
        const result = parseFloat(numUm) + parseFloat(numDois);

        res.send(`resultado da adição: ${result}`);

    } catch (error) {
        console.error(`Erro na adição: ${error}`);
        res.status(500).send("Erro ao processar a adição");
    }
});

 app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


//subtração
app.get("/subtracao/:numUm/:numDois/", (req, res) =>{
    try {
        const {numUm, numDois} = req.params;
        const result = parseFloat(numUm) - parseFloat(numDois);
       
        res.send(`resultado da subtracao: ${result}`);
        
    } catch (error) {
        console.error(`resultado da subtração: ${result}`);
        res.status(500).send("Erro ao processar a subtração");
    }
});

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

//multiplicação
app.get("/multiplicacao/:numUm/:numDois/", (req, res) =>{
    try {
        const {numUm, numDois} = req.params;
        const result = parseFloat(numUm) - parseFloat(numDois);
       
        res.send(`resultado da multiplicação: ${result}`);
        
    } catch (error) {
        console.error(`resultado da multiplicação: ${result}`);
        res.status(500).send("Erro ao processar a multiplicação");
    }
});

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

//divisão

app.get("/divisao/:numUm/:numDois/", (req, res) =>{
    try {
        const {numUm, numDois} = req.params;
        const result = parseFloat(numUm) - parseFloat(numDois);
       
        res.send(`resultado da divisao: ${result}`);
        
    } catch (error) {
        console.error(`resultado da divisão: ${result}`);
        res.status(500).send("Erro ao processar a divisão");
    }
});

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});