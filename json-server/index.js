import jsonServer from 'json-server';
import path, {dirname} from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));

server.use(jsonServer.defaults());
server.use(jsonServer.bodyParser);


const port = 8080;


server.use(async (req, res, next) => {
    await new Promise(resolve => {
        setTimeout(resolve, 800)
    })
    next()
});

server.use((req, res, next) => {
    if (req.method === 'POST') {
        req.body.createdAt = Date.now();
    }
    next();
});

let notificationsCount = 1

server.get('/notifications',(req, res) => {
    try {
        notificationsCount+= 1
        return res.json({notificationsCount})
    } catch (e) {
        return res.status(500).json({message: e.message})
    }
})


server.use(router);

const httpServer = http.createServer(server);

httpServer.listen(port, () => {
    console.log(`JSON Server is running port: ${port}`);
});
