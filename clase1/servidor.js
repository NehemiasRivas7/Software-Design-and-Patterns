const http = require('http');

http.createServer((req, res) => {
    console.log('Aquí terminamos.');
    res.write('Hola desde Node.js ...');
    res.end();
}).listen(3000)

// In general, this code creates an HTTP server that listens on port 3000. When a request is received, it logs a message to the console, sends a response with the text "Hola desde Node.js ...", and then ends the response.

// requite('http') is a built-in module in Node.js that allows you to create an HTTP server. 
// The createServer method takes a callback function that is executed every time a request is received. The callback function has two parameters: req (the request object) and res (the response object).
// write is a method of the response object that is used to send data back to the client. In this case, it sends the string "Hola desde Node.js ...".
// The listen method is used to specify the port number on which the server will listen for incoming requests. In this case, it is set to 3000.