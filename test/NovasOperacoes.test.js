import { quadrado, areaTriangulo, dezPorCento } from '../calculadora/novasOperacoes.js'

test("Testar a função quadrado", () => {
    let resultado = quadrado(5)
    expect(resultado).toBe(25)
})

test("Testar a área do triângulo", () => {
    let resultado = areaTriangulo(10, 6)
    expect(resultado).toBe(30)
})

test("Testar 10% de um número", () => {
    let resultado = dezPorCento(200)
    expect(resultado).toBe(20)
})