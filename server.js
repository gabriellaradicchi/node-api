const http = require('http');


const usuarios = [];

const server = http.createServer((req, res) => {
    const { method, url } = req;

    
    res.setHeader('Content-Type', 'application/json');

    if (url === '/usuarios' && method === 'GET') {
        res.writeHead(200);
        res.end(JSON.stringify(usuarios));
    }
    
  
    else if (url === '/usuarios' && method === 'POST') {
        let body = '';

        
        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        
        req.on('end', () => {
            try {
                const novoUsuario = JSON.parse(body);
                usuarios.push(novoUsuario);
                
                res.writeHead(201);
                res.end(JSON.stringify({ mensagem: 'Cadastrado!', usuario: novoUsuario }));
            } catch (erro) {
                res.writeHead(400);
                res.end(JSON.stringify({ erro: 'JSON inválido' }));
            }
        });
    } 
    
    
    else {
        res.writeHead(404);
        res.end(JSON.stringify({ erro: 'Rota não encontrada' }));
    }
});

server.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});