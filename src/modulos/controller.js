import { readFile } from 'fs'
export const Lista = async (request, response) =>{
    const nemHtml = await readFile("../index.html")
 

     response.setHeader('Content-Type', 'text/html, charset=uft-8')
     response.writeHead(200)
     response.end(newHtml)
}
