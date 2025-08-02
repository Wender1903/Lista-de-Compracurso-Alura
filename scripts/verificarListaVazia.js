const mensagemListaVazia = document.querySelector('.mensagem-lista-vazia')

function verificarListaVazia(listaDeCompras) {
    const itemsDalista = listaDeCompras.querySelectorAll('li')

    if (itemsDalista.length === 0) {
        mensagemListaVazia.style.display = 'block'
    } else {
        mensagemListaVazia.style.display = 'none'
    }
}

export default verificarListaVazia;