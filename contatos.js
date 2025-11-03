'use strict'

async function lerContatos(){

    const url = "https://bakcend-fecaf-render.onrender.com/contatos"
    const response = await fetch(url)
    const contatos = await response.json()
    console.log(contatos)
    return contatos
}


async function criarContato(contato){
    const url = "https://bakcend-fecaf-render.onrender.com/contatos"
    const options = {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(contato)
    }

    const response = await fetch(url, options)
    console.log(response.ok)
    return response.ok
}

async function deletarContato(id){
    const url = `https://bakcend-fecaf-render.onrender.com/contatos/${id}`
    const options = {
        method: "DELETE",
    }

    const response = await fetch(url, options)
    return response.ok
}

async function atualizarContato(id, contato){
    const url = `https://bakcend-fecaf-render.onrender.com/contatos/${id}`
    const options = {
        method: "PUT",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(contato)
    }

    const response = await fetch(url, options) 
    console.log(response.ok)
    return response.ok
}




const novoContato = {
    "nome": "Enzo Carrilho",
    "celular": "11 9 1345-5678",
    "foto": "semFoto",
    "email": "lemon@gmail.com",
    "endereco": "Rua Farah Dib Bechara",
    "cidade": "Carapicuíba"
}
