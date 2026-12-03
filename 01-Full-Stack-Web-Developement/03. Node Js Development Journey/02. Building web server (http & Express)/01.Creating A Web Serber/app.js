const http = require('http')
const fs = require('fs')
const url = require('url');
const path = require('path');


const server = http.createServer((req, res)=>{
    // console.log(req)
    // console.log(res)
    // console.log("request recived")
    // res.write("<h1>hi there</h1> \n");
    // res.write("pis new \n")
    // res.end("how are you")

       const parssedUrl = url.parse(req.url, true);
       const pathFile = parssedUrl.path;
       const requestedUrl = "../folder" + pathFile
    
       console.log(parssedUrl);
       if(pathFile === "/"){
        pathFile = "/index.html"
       }
         fs.readFile(requestedUrl, (err, data) =>{
               if(err){
                   res.write(err);
                   res.end()
               }
               else{

                res.write("<h1>hi this is about page </h1>");
                res.write(data)
                res.end()
               }
        }) 
             
       }     
)
  const PORT =1234;  // why the professional developer is write PORT 
  server.listen(PORT,()=>{
    console.log(`server running on port: http://localhost:${PORT}`)
  })