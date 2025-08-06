// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


let amigos = [];


function agregarAmigo() {
    let nombre = document.getElementById('amigo').value;
    if (nombre == "") {
        alert('Por favor, ingresa un nombre');
    } else {
        amigos.push(nombre);
        document.getElementById('amigo').value = "";    
    }

    listarAmigoss();
}

function listarAmigoss() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    for (i = 0; i < amigos.length; i++){
        lista.innerHTML += "<li>" + amigos[i] + "</li>";
    }
}

function sortearAmigo() {

    if (amigos == "") {
        alert("La lista de amigos esta vacia, agrega nombres de amigos");
    } else {
        let indiceAleatorio = Math.floor(Math.random() * amigos.length);
        let amigoSorteado = amigos[indiceAleatorio];

        document.getElementById('resultado').innerHTML = `El amigo aleatorio es ${amigoSorteado}`;
    }

    

}
