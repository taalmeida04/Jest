function quadrado(numero){
    let res = numero * numero
    return res
}

function areaTriangulo(base, altura){
    let res = (base * altura) / 2
    return res
}

function dezPorCento(numero){
    let res = numero * 0.10
    return res
}

export { quadrado, areaTriangulo, dezPorCento }