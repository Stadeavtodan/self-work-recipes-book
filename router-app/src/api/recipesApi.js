const API_URL = 'https://dummyjson.com/recipes'

async function request(url, notFoundText = "Not found"){
    let response;

    try{
        response = await fetch(url)

        if(response.status === 404){
            throw new Error(notFoundText)
        }
    }
}