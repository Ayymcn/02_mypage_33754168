var http = require("http");
const port = 8000;

// HTML & CSS Part for main page (/)
const myPageHtml = `
<!DOCTYPE html>
<html>
<head>
    <title>My Page - 33754168</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f9;
            color: #333;
            margin: 40px;
        }
        h1 {
            color: #007bff;
            border-bottom: 2px solid #007bff;
            padding-bottom: 10px;
        }
        h2 {
            color: #6c757d;
        }
        p {
            line-height: 1.6;
        }
    </style>
</head>
<body>
    <h1>Hello, I am Aymen Hamdaoui</h1>
    <h2>Student ID: 33754168</h2>
    <p>This is my first Node.js web server application!</p>
    <p>To see my second page, modify the path by adding "/about"</p>
    <p>I enjoy watching football and I'm currently studying Computer Science.</p>
    <p>Tic Tac extra paragraph, let's see if it is going to change</p>
</body>
</html>
`;

// HTML & CSS Part for the about page (/about)
const aboutPageHtml = `
<!DOCTYPE html>
<html>
<head>
    <title>About - Aymen Hamdaoui</title>
</head>
<body>
    <h1>About This Web Application</h1>
    <p>This server was built using Node.js and the built-in 'http' module.</p>
    <p>The routing logic allows the server to serve this page when the '/about' URL is requested.</p>
    <p>Go back to the <a href="/">home page</a>.</p>
</body>
</html>
`;

// Server Routing map
http.createServer(function(req, res) {
    
    // requested url
    console.log(`Requested URL: ${req.url}`);
    // checking some informations
    // console.log(req);

    // --- ROUTING LOGIC ---
    if (req.url === '/') {
        // 1. main page path
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(myPageHtml);
        
    }  else if (req.url === '/about') {
        // 2. about page path
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(aboutPageHtml);
        
    } else {
        // 3. rest non-existing pages
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Not Found. Use / or /about");
    }

}).listen(port, function() {
    console.log(`Node server is running on port ${port}. Visit http://localhost:${port}`);
});



