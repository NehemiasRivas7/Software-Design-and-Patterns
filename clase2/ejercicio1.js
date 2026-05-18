async function getData() {

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
       
        if (!response.ok) throw new Error("Error "+ response.status);
        
        const data = await response.json(); 
        const five = data.filter((result) => result.id <=5)
        console.log(five);
        console.log(five.length); 
    } catch (error) {
        console.log(error);
    }
}

getData();

// A better one
async function getData2() {

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
       
        if (!response.ok) throw new Error("Error "+ response.status);
        
        const data = await response.json(); 
        const five = data.slice(0,5)
        console.log(five); 
        console.log(five.length);
    } catch (error) {
        console.log(error);
    }
}

getData2();