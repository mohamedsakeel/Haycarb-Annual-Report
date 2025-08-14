const https = require('https');
const http = require('http');
const fs = require('fs');
const next = require('next');

const app = next({ dev: false });
const handle = app.getRequestHandler();

app.prepare().then(() => {
    // HTTPS server
    https.createServer({
        key: fs.readFileSync('/etc/letsencrypt/live/annualreport.haycarb.com/privkey.pem'),
        cert: fs.readFileSync('/etc/letsencrypt/live/annualreport.haycarb.com/fullchain.pem')
    }, (req, res) => {
        handle(req, res);
    }).listen(443, () => {
        console.log('HTTPS server running on https://annualreport.haycarb.com');
    });

    // HTTP redirect to HTTPS
    http.createServer((req, res) => {
        res.writeHead(301, { "Location": "https://" + req.headers['host'] + req.url });
        res.end();
    }).listen(80, () => {
        console.log('HTTP redirect server running on port 80');
    });
});

