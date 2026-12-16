const alfabeto = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
const N = alfabeto.length;

var llave = []
var letrasS = []




function separar(){
    let clave = document.getElementById("clave").value;
    let palabra = document.getElementById("palabra").value;
                
    let separar = palabra.split(" ");
    let claveL = clave.split(" ");

    //quita espacios
     let letras = separar.join("");
    let clavel2 = claveL.join("");

    //arreglso finales
    llave = clavel2.split("");
    letrasS = letras.split("");

}

function numerar(arr){
    separar();
    final = []
    for (let i of arr) {
        switch(i.toUpperCase()){
            case "A": case "Á": final.push(0); break;
            case "B": final.push(1); break;
            case "C": final.push(2); break;
            case "D": final.push(3); break;
            case "E": case "É": final.push(4); break;
            case "F": final.push(5); break;
            case "G": final.push(6); break;
            case "H": final.push(7); break;
            case "I": case "Í": final.push(8); break;
            case "J": final.push(9); break;
            case "K": final.push(10); break;
            case "L": final.push(11); break;
            case "M": final.push(12); break;
            case "N": final.push(13); break;
            case "Ñ": final.push(14); break;
            case "O": case "Ó": final.push(15); break;
            case "P": final.push(16); break;
            case "Q": final.push(17); break;
            case "R": final.push(18); break;
            case "S": final.push(19); break;
            case "T": final.push(20); break;
            case "U": case "Ú": case "Ü": final.push(21); break;
            case "V": final.push(22); break;
            case "W": final.push(23); break;
            case "X": final.push(24); break;
            case "Y": final.push(25); break;
            case "Z": final.push(26); break;
            default: break;
        }
    }
    return final
}

function desnumerar(arr) {
    final = [];
    for (let i of arr) {
        i = ((i % N) + N) % N;
        final.push(alfabeto[i]);
    }
  return final;
}

function cosm(frase, llave){

for (let i = 0; i < llave.length; i++) {
    while (true){
        if (llave.length < frase.length){
            llave.push(...llave)
        }
        else{
            break;
        }
    }

    frase[i] += llave[i];
}
return frase
}

function cosmin(frase, llave){

for (let i = 0; i < llave.length; i++) {
    while (true){
        if (llave.length < frase.length){
            llave.push(...llave)
        }
        else{
            break;
        }
    }

    frase[i] -= llave[i];
}
return frase
}

function cifrar(){
    let Npalabra = numerar(llave)
    let Npalabra2 = numerar(letrasS)
    let areglo = cosm(Npalabra2, Npalabra);
    //versión en texto
    let clave = Npalabra2.join("")
    let palabra = areglo.join("")

    console.log("----------------------------")
    console.log("clave " + clave)
    console.log("----------------------------")
    console.log("frase " + palabra)

    let Npalabra3 = desnumerar(Npalabra)
    let Npalabra4 = desnumerar(Npalabra2)

    //versión en texto
    let clave2 = Npalabra3.join("")
    let palabra2 = Npalabra4.join("")

    console.log("----------------------------")
    console.log("clave " + clave2)
    console.log("----------------------------")
    console.log("frase " + palabra2)
    document.getElementById("cifrar").innerHTML = palabra2;
}

function decifrar(){
    let Npalabra = numerar(llave)
    let Npalabra2 = numerar(letrasS)
    let areglo = cosmin(Npalabra2, Npalabra);
    //versión en texto
    let clave = Npalabra2.join("")
    let palabra = areglo.join("")

    console.log("----------------------------")
    console.log("clave " + clave)
    console.log("----------------------------")
    console.log("frase " + palabra)

    let Npalabra3 = desnumerar(Npalabra)
    let Npalabra4 = desnumerar(Npalabra2)

    //versión en texto
    let clave2 = Npalabra3.join("")
    let palabra2 = Npalabra4.join("")

    console.log("----------------------------")
    console.log("clave " + clave2)
    console.log("----------------------------")
    console.log("frase " + palabra2)
    document.getElementById("decifrar").innerHTML = palabra2;
}