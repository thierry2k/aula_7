import http from 'node:http'
//import {roteador} from "./src/routes"
const port = 3000;

const server = http.createServer((request, response )=>{
    
    response.setHeader('Content-Type', 'text/html, charset=uft-8')
         response.writeHead(301, {'location': '/'})
         response.end()
})

 
 server.listen(3000, ()=> console.log('Servidor  rodando na porta 3000'))         