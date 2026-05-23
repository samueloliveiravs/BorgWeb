const BASE_URL = 'https://turmasic.discloud.app'

async function getTurmas() {
    try {

        const response = await fetch(`${BASE_URL}/turmas`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        })

        const data = await response.json();

        console.log(data)

        let lista = document.getElementById('list')
        lista.innerHTML = ''

        data.forEach(turma => {
            let li = document.createElement('li')

            let span = document.createElement('span')
            span.textContent = `${turma.nome} - `

            let btnEditar = document.createElement('button')
            btnEditar.textContent = "Editar"

            let editando = false
            let input = document.createElement('input')
            input.value = span.textContent

            btnEditar.onclick = async () => {

                if (!editando) {
                    input.value = span.textContent
                    li.replaceChild(input, span)
                    btnEditar.textContent = "Salvar"
                    input.focus()

                    editando = true
                } else {
                    const novoNome = input.value
                    try {
                        await editarTurma(turma.id, novoNome)
                        btnEditar.textContent = "Editar"
                        editando = false
                        span.textContent = novoNome
                        li.replaceChild(span, input)
                        getTurmas()
                    } catch (error) {
                        alert("erro ao editar", error)
                    }
                }
            }


            let btn = document.createElement('button')
            btn.textContent = "Excluir Turma"
            btn.onclick = () => deletarTurma(turma.id)

            li.appendChild(span)
            li.appendChild(btnEditar)
            li.appendChild(btn)

            lista.appendChild(li)
        });

    } catch (error) {
        console.error(error)
    }
}

async function deletarTurma(id) {
    try {
        const response = await fetch(`${BASE_URL}/turmas/${id}`, {
            method: 'DELETE'
        })

        getTurmas()
        alert(`A turma de id ${id} foi deletada com sucesso`)
    } catch (error) {
        alert("Erro: ", error)
    }

}

async function editarTurma(id, nomeTurma) {
    try {
        const response = await fetch(`${BASE_URL}/turmas/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                "nome": nomeTurma
            })
        })

        alert(`Turma de id ${id} atualizada para nome: ${nomeTurma}`)
    } catch (error) {
        alert(error)
    }
}

document.getElementById('btnCriarTurma').addEventListener('click', async () => {
    let nomeTurma = document.getElementById('nomeTurma')
    let periodoTurma = document.getElementById('periodoTurma')
    let anoTurma = document.getElementById('anoTurma')


    try {
        const response = await fetch(`${BASE_URL}/turmas`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                "nome": nomeTurma.value,
                "periodo": periodoTurma.value,
                "ano": anoTurma.value
            })
        })

        const data = await response.json()
        console.log("sucesso", data)
        getTurmas()

        nomeTurma.value = ""
        periodoTurma.value = ""
        anoTurma.value = ""

    } catch (error) {
        console.error("Erro: ", error)
    }


})














async function criarAluno(nome, email) {
    try {
        const response = await fetch(`${BASE_URL}/alunos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                'nome': nome,
                'email': email
            })
        })

    } catch (error) {

    }

}

async function getAluno(id) {
    try {

        const response = await fetch(`${BASE_URL}/alunos/${id}`)

    } catch (error) {

    }
}

async function deleteAluno(id) {
    try {
        const response = await fetch(`${BASE_URL}/alunos/${id}`, {
            method: 'DELETE'
        })

    } catch (error) {

    }

}

getTurmas()