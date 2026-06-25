// módulos externos
import express from 'express'

// módulos internos
import { somar, subtrair, multiplicar, dividir } from './calculadora/operacoes.js'
import { quadrado, areaTriangulo, dezPorCento } from './calculadora/novasOperacoes.js'

const app = express()

app.get('/somar/:n1/:n2', (req, res) => {
    let { n1, n2 } = req.params

    let resposta = {
        resultado: somar(parseInt(n1), parseInt(n2))
    }

    res.json(resposta)
})

app.get('/subtrair/:n1/:n2', (req, res) => {
    let { n1, n2 } = req.params

    let resposta = {
        resultado: subtrair(parseInt(n1), parseInt(n2))
    }

    res.json(resposta)
})

app.get('/multiplicar/:n1/:n2', (req, res) => {
    let { n1, n2 } = req.params

    let resposta = {
        resultado: multiplicar(parseInt(n1), parseInt(n2))
    }

    res.json(resposta)
})

app.get('/dividir/:n1/:n2', (req, res) => {
    let { n1, n2 } = req.params

    let resposta = {
        resultado: dividir(parseInt(n1), parseInt(n2))
    }

    res.json(resposta)
})

app.get('/quadrado/:numero', (req, res) => {
    let { numero } = req.params

    let resposta = {
        resultado: quadrado(parseInt(numero))
    }

    res.json(resposta)
})

app.get('/areatriangulo/:base/:altura', (req, res) => {
    let { base, altura } = req.params

    let resposta = {
        resultado: areaTriangulo(parseInt(base), parseInt(altura))
    }

    res.json(resposta)
})

app.get('/dezporcento/:numero', (req, res) => {
    let { numero } = req.params

    let resposta = {
        resultado: dezPorCento(parseInt(numero))
    }

    res.json(resposta)
})

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
})