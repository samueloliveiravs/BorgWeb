let formulario = document.getElementById('form')

formulario.addEventListener("submit", (e)=>{
    e.preventDefault()

    let emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/

    let nome = document.getElementById('nome').value.trim()
    let email = document.getElementById('email').value.trim()

    let erro = document.getElementById('erro')

    erro.textContent = ""

    if(nome === ""){
        erro.textContent = 'Nome Invalido'
        return
    }

    if(nome.length < 4){
        erro.textContent = "Nome com caracteres insuficientes"
        return
    }

    if(!emailRegex.test(email)){
        erro.textContent = "Email inválido"
        console.log(emailRegex.test(email))
        return
    }

    formulario.submit()
})

