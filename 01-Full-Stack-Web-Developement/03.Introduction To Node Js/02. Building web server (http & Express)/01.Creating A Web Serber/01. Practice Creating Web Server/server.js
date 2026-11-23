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
           res.write("<h1>hi there</h1> \n");
          

           if(req.url === "/login"){
            res.write(readFile)
             
           }
      res.end()


}).listen(PORT,()=>{
    console.log(`server running on port http://localhost:${PORT}`)
})