let botProximo = document.querySelector('.proximo');
let botAnterior = document.querySelector('.anterior')
let lista = document.querySelectorAll('img');

contador = 0;

botProximo.onclick = function passarSlid(){
    document.querySelector('img.ativo').classList.remove('ativo');

    if(contador < 2){
        contador += 1;
    }else{
        contador = 0;
    }

    lista[contador].classList.add('ativo');
}

botAnterior.onclick = function voltarSlid(){
    document.querySelector('img.ativo').classList.remove('ativo');

    if (contador > 0){
        contador -= 1;
    }else{
        contador = 2;
    }

    lista[contador].classList.add('ativo')
}