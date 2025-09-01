const express = require("express");
const app = express();
const PORT = 8081;

//rota:
app.get("/ano/:ano", (req, res) => {

    const {ano} = req.params;

    //Converter
    const anoNum = parseInt(ano);

    //quando não for um número válido
    if (isNaN(anoNum)) {
        return res.status(400).send("Informe um ano válido.");
    }

    //Um ano é bissexto é:

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
}); 
    const bissexto = (anoNum % 4 === 0 && anoNum % 100 !== 0) || (anoNum % 400 === 0);

    if (bissexto) {
        res.status(200).send(`O ano ${anoNum} é bissexto`);
    } else {
        res.status(200).send(`O ano ${anoNum} não é bissexto`);
    }
})