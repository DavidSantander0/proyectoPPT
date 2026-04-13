let puntosTu = 0;
let puntosCpu = 0;

function irAJugar() {
    document.getElementById('pantalla-inicio').classList.add('hidden');
    document.getElementById('pantalla-juego').classList.remove('hidden');
    
    //  inicio
    const msg = document.getElementById('mensaje-estado');
    msg.innerText = "3...";
    setTimeout(() => msg.innerText = "2...", 600);
    setTimeout(() => msg.innerText = "1...", 1200);
    setTimeout(() => msg.innerText = "¡YA!", 1800);
}

function seleccionar(opcionUsuario) {
    const opciones = ['piedra', 'papel', 'tijera'];
    const eleccionCpu = opciones[Math.floor(Math.random() * 3)];
    
    // elección del jugador
    document.getElementById('img-usuario').src = `img/${opcionUsuario}.png`;
    document.getElementById('img-usuario').classList.remove('hidden');
    document.getElementById('placeholder-usuario').classList.add('hidden');

    //  CPU "eligiendo"
    document.getElementById('cpu-texto').innerText = "CPU ELIGE....";
    document.getElementById('img-cpu').classList.add('hidden');
    document.getElementById('placeholder-cpu').classList.remove('hidden');

    // Revelar resultado tras 1 segundo
    setTimeout(() => {
        // Mostrar elección de CPU
        document.getElementById('img-cpu').src = `img/${eleccionCpu}.png`;
        document.getElementById('img-cpu').classList.remove('hidden');
        document.getElementById('placeholder-cpu').classList.add('hidden');
        document.getElementById('cpu-texto').innerText = "CPU ELIGIÓ";

        // Comparar
        let veredicto = "";
        if (opcionUsuario === eleccionCpu) {
            veredicto = "¡EMPATE!";
        } else if (
            (opcionUsuario === 'piedra' && eleccionCpu === 'tijera') ||
            (opcionUsuario === 'papel' && eleccionCpu === 'piedra') ||
            (opcionUsuario === 'tijera' && eleccionCpu === 'papel')
        ) {
            veredicto = "¡GANASTE!";
            puntosTu++;
        } else {
            veredicto = "¡PERDISTE!";
            puntosCpu++;
        }

        // Actualizar Marcador
        document.getElementById('score-tu').innerText = puntosTu;
        document.getElementById('score-cpu').innerText = puntosCpu;

        // Mostrar Pantalla de Resultado
        setTimeout(() => {
            document.getElementById('veredicto').innerText = veredicto;
            document.getElementById('overlay-resultado').classList.remove('hidden');
        }, 500);
    }, 1000);
}

function reiniciarRonda() {
    // Escondemos el cuadro de resultado
    document.getElementById('overlay-resultado').classList.add('hidden');
    
    // Limpiamos la arena para poder elegir de nuevo
    document.getElementById('img-usuario').classList.add('hidden');
    document.getElementById('placeholder-usuario').classList.remove('hidden');
    document.getElementById('img-cpu').classList.add('hidden');
    document.getElementById('placeholder-cpu').classList.remove('hidden');
    document.getElementById('cpu-texto').innerText = "CPU ELIGE....";
    document.getElementById('mensaje-estado').innerText = "¡Siguiente ronda!";
}

function volverMenu() {
    // Recarga la página para resetear puntos y volver al inicio
    location.reload();
}