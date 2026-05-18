async function obtenerPOstConAutor(PostId) {
    
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${PostId}`);
        if (!response.ok) throw new Error("Failed");

        const data = await response.json();
        const userId = data.userId;

        const secondResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
        if (!secondResponse.ok) throw new Error("Failed");

        const secondData = await secondResponse.json();

        const singleResponse = {
            title: data.title,
            body: data.body,
            name: secondData.name
        }
        console.log(singleResponse);
    } catch (error) {
        console.log(error);
        
    }

}


obtenerPOstConAutor(4);