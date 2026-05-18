// Ppromise all works to fetch data or get promises but art the same tiem and not wait till one promise is resolved or rejected to continue to the next one
async function getEverything() {

    try {
        const [users, posts, fotos] = await Promise.all(
            [
                fetch("https://jsonplaceholder.typicode.com/users").then(response=>response.json()),
                fetch("https://jsonplaceholder.typicode.com/posts").then(response=>response.json()),
                fetch("https://jsonplaceholder.typicode.com/photos").then(response=>response.json())
            ]
        );
        console.log("Users: ",  users.slice(0,3));
        console.log("Posts: ",  posts.slice(0,3));
        console.log("Photos: ",  fotos.slice(0,3));

    } catch (error) {
    console.log(error);
    }
    
}

console.log(getEverything());

