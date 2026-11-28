const os = require('os')
const fs = require('fs')
const path = require('path')
const url = require('url')
const http = require('http')
let readFile = fs.readFileSync('index.html', 'utf8')
const PORT = 8000
http.createServer((req,res)=>{
           console.log(req.url)
           console.log(req.method)
           res.writeHead(200,{'Content-Type':'text/html'})
           if(req.url === "/" && req.method === "GET"){
            res.write("<h1>hi there</h1> \n");
            res.write("<h2>this is home page</h2> \n");
           }
               

           else if(req.url === "/login" && req.method === "GET"){
            res.write(readFile)
             
           }
           else if(req.url === "/about" && req.method === "GET"){
            res.write("<h1>about page</h1>")
             
           }

           else if(req.url === "/about" && req.method === "POST"){
            res.write("<h1>about page by post method </h1>")
              
           }

           else{
            res.write("<h1>404 page not found</h1> \n");
           }
      res.end()


}).listen(PORT,()=>{
    console.log(`server running on port http://localhost:${PORT}`)
})