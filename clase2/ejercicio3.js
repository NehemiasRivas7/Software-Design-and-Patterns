async function obtenerPerfilCompleto(userId) {
    try {

        const [user, post, albums] = await Promise.all([
            fetch(`https://jsonplaceholder.typicode.com/users/${userId}`).then(r=>r.json()).catch(e=>console.log("Users failed", e)),
            fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`).then(r=>r.json()).catch(e=>console.log("Posts failed", e)),
            fetch(`https://jsonplaceholder.typicode.com/albums?userId=${userId}`).then(r=>r.json().catch(e=>console.log("Albums failed", e)))
        ]);
    
        const objectCompelte = {
            id: user.id,
            userId: user.userId,
            name: user.name,
            posts: post.length,
            albums: albums
        }

        console.log(objectCompelte);

    } catch (error) {
        console.log("Failed. ", error);
    }

}
obtenerPerfilCompleto(1);