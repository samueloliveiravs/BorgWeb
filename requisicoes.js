const BASE_URL = 'http://localhost:8080'

async function buscarTodos() {

    try {
        const response = await fetch(`${BASE_URL}/turmas`)

        const posts = await response.json()
        console.log(posts)

        const ul = document.getElementById('list')

        posts.forEach((post) => {
            let li = document.createElement('li')
            li.textContent = post.title

            ul.appendChild(li)
        })
    } catch (error) {
        console.error("Algo deu errado: " + error)
    }

}

async function buscarPosts() {

    try {
        const response = await fetch(`${BASE_URL}/posts`)

        const posts = await response.json()

        const ul = document.getElementById('list')

        posts.forEach((post) => {
            let li = document.createElement('li')
            li.textContent = post.title

            ul.appendChild(li)
        })
    } catch (error) {
        console.error("Algo deu errado: " + error)
    }

}

buscarPosts()
buscarTodos()