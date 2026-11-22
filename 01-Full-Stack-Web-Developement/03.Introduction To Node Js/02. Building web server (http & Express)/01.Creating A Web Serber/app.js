const http = require('http')

const server = http.createServer((req,res)=>{
    // console.log(req)
    // console.log(res)
    console.log("request recived")
    res.write("<h1>hi there</h1> \n");
    res.write("pis new \n")
    res.end("how are you")
})
const port =1234;  // why the professional developer is write PORT 
server.listen(port,()=>{
    console.log(`server running on port: ${port}`)
})