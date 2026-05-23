function listarDisponiveis(acervo){
    let livrosDisponiveis = []

    for(livro in acervo){
        if(livro.disponivel == true){
            livrosDisponiveis.push(livro)
        }
    }

    return livrosDisponiveis
}


async function cadastrarProduto(dados) {
    const response = await fetch('url', {
        method: 'POST',
        headers:{
            'Content-Type': 'application/json' 
        },
        body: JSON.stringify(dados)
    })
}