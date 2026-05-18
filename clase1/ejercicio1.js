import http from 'http';


http.createServer((req, res) => {
    console.log('Aquí, de nuevo, terminamos');
    res.write("Hola, soy Emanuel, aún tengo que apreder mucho de muchos")
    res.write("Nos vemos, luego, todo estará bien, si en tu estar está quién más importa")
    res.write("   adios")
    res.end()
}).listen(4000)