// const http = require('http');

// const server = http.createServer((req, res) => {
//     console.log(req.url);
//     console.log(req.method);

//     res.end('<h1>Hello World</h1>');
// });

// server.listen(3000, () => {
//     console.log('Server is running');
// });

// ------------------------------------------------------------------------------------


// const http = require('http');

// const server = http.createServer((req, res) => {

//     res.write('Hello');
//     res.write(' Atruba');

//     res.end();

// });

// server.listen(3000);


// ------------------------------------------------------------------------------------


// const http = require("http");

// const server = http.createServer((req, res) => {
//     res.statusCode = 500;

//     res.end("Success");
// });

// server.listen(3000);

// ------------------------------------------------------------------------------------


// const http = require('http');

// const server = http.createServer((req, res) => {

//     res.setHeader('Content-Type', 'text/plain');
//     res.end('<h1>Hello World</h1>');                //  <h1>Hello World</h1>


//     res.setHeader('Content-Type', 'text/html');
//     res.end('<h1>Hello World</h1>');                   // Hello World

// });

// server.listen(3000);


// ------------------------------------------------------------------------------------



// const http = require("http");

// const server = http.createServer((req, res) => {
//   res.writeHead(200, {
//     "Content-Type": "text/plain",
//   });

//   res.end("Hello World");
// });

// server.listen(3000);


// ------------------------------------------------------------------------------------



// const http = require("http");

// const server = http.createServer((req, res) => {
//     if (req.url === "/home") {
//         res.end("Welcome to Home Page");
//     } else if (req.url === "/about") {
//         res.end("Welcome to About Page");
//     } else if (req.url === "/contact") {
//         res.end("Welcome to Contact Page");
//     } else {
//         res.statusCode = 404;
//         res.end("Page Not Found");
//     }
// });

// server.listen(3000, () => {
//     console.log("Server is running on port 3000");
// });


// ------------------------------------------------------------------------------------



// const http = require('http');

// const server = http.createServer((req, res) => {

//     const user = {
//         name: 'Atruba',
//         course: 'MERN Stack'
//     };

//     res.setHeader('Content-Type', 'application/json');

//     res.end(JSON.stringify(user));

// });

// server.listen(3000);


// ------------------------------------------------------------------------------------
