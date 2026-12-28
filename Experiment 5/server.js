// Experiment 5: Implementing GET, POST, PUT and DELETE Routes in Node.js
// Lab Manual - FSD Workshop-I (25VA351)

// Step 12: Start the program and import the built-in HTTP module
const http = require('http');

const PORT = 3000;

// Step 11: Create an in-memory array containing sample student records
let students = [
    { id: 1, name: 'Aarav', age: 20 }
];

// Helper to send JSON responses
function sendJSON(res, statusCode, payload) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(payload, null, 2));
}

// Helper to read and parse JSON body
function parseRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', (chunk) => {
            body += chunk.toString();
        });
        req.on('end', () => {
            if (!body.trim()) {
                return reject(new Error('Empty request body'));
            }
            try {
                const parsed = JSON.parse(body);
                resolve(parsed);
            } catch (err) {
                reject(new Error('Invalid JSON'));
            }
        });
        req.on('error', (err) => reject(err));
    });
}

// Step 10: Create an HTTP server and read the request method and URL for every request
const server = http.createServer(async (req, res) => {
    const { method, url } = req;
    const urlParts = url.split('/').filter(Boolean);

    // GET /students
    if (method === 'GET' && url === '/students') {
        return sendJSON(res, 200, students);
    }

    // POST /students
    if (method === 'POST' && url === '/students') {
        try {
            const data = await parseRequestBody(req);
            if (!data || typeof data.name !== 'string' || !data.name.trim() || typeof data.age !== 'number') {
                return sendJSON(res, 400, { error: 'Invalid student data. Provide name (string) and age (number).' });
            }
            const newStudent = {
                id: Date.now(),
                name: data.name.trim(),
                age: data.age
            };
            students.push(newStudent);
            return sendJSON(res, 201, newStudent);
        } catch (err) {
            return sendJSON(res, 400, { error: err.message });
        }
    }

    // Routes with /students/:id
    if (urlParts.length === 2 && urlParts[0] === 'students') {
        const id = Number(urlParts[1]);
        if (Number.isNaN(id)) {
            return sendJSON(res, 400, { error: 'Invalid student ID' });
        }

        const index = students.findIndex((s) => s.id === id);

        // PUT /students/:id
        if (method === 'PUT') {
            if (index === -1) {
                return sendJSON(res, 404, { error: 'Student not found' });
            }
            try {
                const data = await parseRequestBody(req);
                if (!data || (data.name !== undefined && typeof data.name !== 'string') || (data.age !== undefined && typeof data.age !== 'number')) {
                    return sendJSON(res, 400, { error: 'Invalid update payload' });
                }
                if (data.name !== undefined) students[index].name = data.name.trim();
                if (data.age !== undefined) students[index].age = data.age;
                return sendJSON(res, 200, students[index]);
            } catch (err) {
                return sendJSON(res, 400, { error: err.message });
            }
        }

        // DELETE /students/:id
        if (method === 'DELETE') {
            if (index === -1) {
                return sendJSON(res, 404, { error: 'Student not found' });
            }
            students.splice(index, 1);
            return sendJSON(res, 200, { message: 'Student deleted' });
        }
    }

    // Unrecognized route
    return sendJSON(res, 404, { error: 'Route not found' });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
