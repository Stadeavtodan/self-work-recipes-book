const API_URL = 'https://dummyjson.com/recipes'

const LIST_FIELDS = 'name,image,cuisine,difficulty,rating,prepTimeMinutes,cookTimeMinutes'

async function request(url, notFoundText = "Not found"){
    let response;

    try{
        response = await fetch(url)

        if(response.status === 404){
            throw new Error(notFoundText)
        }

        if(!response.ok){
            throw new Error(`Server returned an error ${response.status}`)
        }
    }catch{
        throw new Error('Could not connect with server')
    }

    if(!response.ok){
        throw new Error(`Server returned an error ${response.status}`)
    }

    return response.json()
}

export const PAGE_SIZE = 12

// export function getRecipes({q = '', page = 1} = {}){
//     const params = new URLSearchParams({
//         limit: PAGE_SIZE,
//         skip: (page - 1) * PAGE_SIZE,
//         select: LIST_FIELDS,
//     })

//     if(q){
//         params.set('q', q)
//         return request()
//     }
//     return request(`${API_URL}?limit=12&select=${LIST_FIELDS}`)
// }
export function getRecipes() {
  return request(`${API_URL}?limit=0&select=${LIST_FIELDS}`)
}

export function getRecipeById(id){
    return request(
        `${API_URL}/${id}?select=${LIST_FIELDS}`,
        `Student with id ${id} was not found`,
    )
}