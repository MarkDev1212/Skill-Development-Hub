// console.log(__filename)
// console.log(__dirname)
const os = require('os');

 const abe = os.arch()

 console.log(abe)

 const http = require('http')

//  console.log(http)

 const server = http.createServer(function(req,res){

    console.log("request recived");
    res.end("hi you are client to send request?")
    
 })

 server.listen(7895,function(){
    console.log("it is listning")
 })