// Experiment 3: Creating a Basic HTTP Server Using Node.js
const http = require('http');

// Step 8: Choose a port number, for example 3000
const PORT = 3000;

// Step 7: Create an HTTP server using http.createServer()
const server = http.createServer((req, res) => {
    // Step 6: Set the response status code to 200
    // Step 5: Set the Content-Type response header to text/plain and add a custom header
    res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Workshop': 'FSD-Workshop-I'
    });

    // Step 4: Send the response body Hello World using res.end()
    res.end('Hello World');
});

// Step 3: Start listening on the selected port
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
