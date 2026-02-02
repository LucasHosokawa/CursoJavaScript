let valores = [7, 5, 6, 4, 2, 8]
/* O código com for(let pos in valores) faz a mesma coisa que esse código abaixo
for (let pos=0; pos < valores.length; pos++) {
    console.log(`A posição ${pos} tem valor ${valores[pos]}`)
} */

for(pos in valores) {
    console.log(`A posição ${pos} tem o  valor ${valores[pos]}`)
}
