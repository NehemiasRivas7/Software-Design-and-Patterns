import http from 'http';


const server = http.createServer((req, res) => {
    if (req.url === '/' && req.method === 'GET') {
        res.write("Hola, this is just the root.");
        res.end();

    } else if (req.url === '/saludo' && req.method === 'GET') {
        res.write(`Hola, amigo, estás en ${req.url}`);
        res.end();
    }
     else if (req.url === '/hora' && req.method === 'GET') {
         res.write(`Hola, amigo, estás en ${req.url} and its ${getCurrentTime()}`);
         res.end();

    } else {
        res.write("Ruta no encontrada")
    }
})

server.listen(3000)

function getCurrentTime() {
    const now = new Date();

    // Extract hours, minutes, seconds
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    // Format: HH:MM:SS
    return `${hours}:${minutes}:${seconds}`;
}