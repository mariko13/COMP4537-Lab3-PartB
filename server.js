const http = require('http');
const url = require('url');

const Utils = require('./modules/utils');
const { STRING } = require("./lang/messages/en/user.js");

class Server {
    constructor(port) {
        this.port = port;
        this.utils = new Utils();
    }

    start() {
        const server = http.createServer((req, res) => {
            const parsedUrl = url.parse(req.url, true);

            if (parsedUrl.pathname === '/COMP4537/labs/3/getDate/') {
                this.handleGetDate(parsedUrl.query, res);
            } else {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('404 Not Found');
            }
        });

        server.listen(this.port, () => {
            console.log(`Server running on port ${this.port}`);
        });
    }

    handleGetDate(query, res) {
        const name = query.name || 'Guest';
        const date = this.utils.getDate();

        const message = STRING.replace('%1', name) + ' ' + date;

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`<span style="color: blue;">${message}</span>`);
    }
}

const server = new Server(process.env.PORT || 8080);
server.start();