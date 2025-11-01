fetch('https://economia.awesomeapi.com.br/json/last/usd-brl').then(resposta => {
    return resposta.json()
}).then(economia => {
    console.log(economia)
    document.getElementById('valorDolar').innerHTML = "Valor atual: R$" + economia.USDBRL.bid
    document.getElementById('valorDolarMaior').innerHTML = "Maior valor: R$" + economia.USDBRL.high
    document.getElementById('valorDolarMenor').innerHTML = "Menor valor: R$" + economia.USDBRL.low
})