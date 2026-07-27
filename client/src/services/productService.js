const API_URL = 'http://localhost:5000/api/products'

export async function getProducts(){
    const response = await fetch(API_URL)
    if(!response.ok){
        throw new Error ('Failed to fetch products')
    }

    return response.json()
}

export async function getProductsById(id){
    const unique = id
    const response = await fetch(`${API_URL}/${unique}`)
    if(!response.ok){
        throw new Error ('Failed to fetch products')
    }

    return response.json()
}

