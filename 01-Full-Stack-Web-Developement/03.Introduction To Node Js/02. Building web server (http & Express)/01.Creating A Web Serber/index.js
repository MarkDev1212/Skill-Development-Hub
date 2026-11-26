const http = require('http')

const server = http.createServer((req,res)=>{
    console.log(req.url)
    if(req.url === "/"){
        res.write("<h1>This is Home Page</h1>")
        res.end("whatever you want is here")
    }
    else if(req.url === "/about"){
        res.write("<h1>This Is About Page</h1>")
        res.end("end page")
    }
     else if(req.url === "/service"){
        res.write("<h1>This Is service Page</h1>")
        res.write("<ul>our provided service is like <li>java</li> <li>javaScript</li></ul>")
        // res.write("<dl> hi there <li>bro</li> <li>bra</li> <di>huri</di></dl>")
        res.end("end page")
    }
    else{
        res.end("<h1>Page Not Found</h1>")
    }
   
})
const PORT =1235;  // why the professional developer is write PORT 
server.listen(PORT,()=>{
    console.log(`server running on port: http//localhost:${PORT}`)
})