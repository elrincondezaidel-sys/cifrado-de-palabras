let Npalabra = []
let Npalabra2 =  []

let Npalabra3 = []
let Npalabra4 =  []

var llave = []
var letrasS = []

var Nclave = []
var Nletras = []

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

function numerar(arr, final){
    separar();
    final = []
    for (let i of arr) {
        switch(i.toUpperCase()){
            case "A": final.push(0); break;
            case "B": final.push(1); break;
            case "C": final.push(2); break;
            case "D": final.push(3); break;
            case "E": final.push(4); break;
            case "F": final.push(5); break;
            case "G": final.push(6); break;
            case "H": final.push(7); break;
            case "I": final.push(8); break;
            case "J": final.push(9); break;
            case "K": final.push(10); break;
            case "L": final.push(11); break;
            case "M": final.push(12); break;
            case "N": final.push(13); break;
            case "Ñ": final.push(14); break;
            case "O": final.push(15); break;
            case "P": final.push(16); break;
            case "Q": final.push(17); break;
            case "R": final.push(18); break;
            case "S": final.push(19); break;
            case "T": final.push(20); break;
            case "U": final.push(21); break;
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

function desnumerar(arr, final){
    final = []
    for (let i of arr) {
        if (i >= 27){
            i = i % 27
        }
        else if(i < 0){
            i = (i + 27) % 27
        }
        
        switch(Number(i)){
            case 0:  final.push("A"); break;
            case 1:  final.push("B"); break;
            case 2:  final.push("C"); break;
            case 3:  final.push("D"); break;
            case 4:  final.push("E"); break;
            case 5:  final.push("F"); break;
            case 6:  final.push("G"); break;
            case 7:  final.push("H"); break;
            case 8:  final.push("I"); break;
            case 9:  final.push("J"); break;
            case 10: final.push("K"); break;
            case 11: final.push("L"); break;
            case 12: final.push("M"); break;
            case 13: final.push("N"); break;
            case 14: final.push("Ñ"); break;
            case 15: final.push("O"); break;
            case 16: final.push("P"); break;
            case 17: final.push("Q"); break;
            case 18: final.push("R"); break;
            case 19: final.push("S"); break;
            case 20: final.push("T"); break;
            case 21: final.push("U"); break;
            case 22: final.push("V"); break;
            case 23: final.push("W"); break;
            case 24: final.push("X"); break;
            case 25: final.push("Y"); break;
            case 26: final.push("Z"); break;
            default: break;
        }
    
    }
    return final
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
    Npalabra = numerar(llave, Nclave)
    Npalabra2 = numerar(letrasS, Nletras)
    let areglo = cosm(Npalabra2, Npalabra);
    //versión en texto
    let clave = Npalabra2.join("")
    let palabra = areglo.join("")

    console.log("----------------------------")
    console.log("clave " + clave)
    console.log("----------------------------")
    console.log("frase " + palabra)

    Npalabra3 = desnumerar(Npalabra, Nclave)
    Npalabra4 = desnumerar(Npalabra2, Nletras)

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
    Npalabra = numerar(llave, Nclave)
    Npalabra2 = numerar(letrasS, Nletras)
    let areglo = cosmin(Npalabra2, Npalabra);
    //versión en texto
    let clave = Npalabra2.join("")
    let palabra = areglo.join("")

    console.log("----------------------------")
    console.log("clave " + clave)
    console.log("----------------------------")
    console.log("frase " + palabra)

    Npalabra3 = desnumerar(Npalabra, Nclave)
    Npalabra4 = desnumerar(Npalabra2, Nletras)

    //versión en texto
    let clave2 = Npalabra3.join("")
    let palabra2 = Npalabra4.join("")

    console.log("----------------------------")
    console.log("clave " + clave2)
    console.log("----------------------------")
    console.log("frase " + palabra2)
    document.getElementById("decifrar").innerHTML = palabra2;
}