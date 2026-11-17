console.log("hello world");

// to run the code in the terminal console useing this "node node-example.js"


 function fn1(){
    console.log("Developer: 1")
 }
 fn1();

 function fn1(){
    console.log("Developer: 2")
 }
fn1()


let first = {
fn2(){
    console.log("Developer: 3")
 }
}
let second ={
    fn2(){
    console.log("Developer: 4")
 }
}

first.fn2()
second.fn2()



//immidatlly invocked function expretion (IIFE)


;(function () {
           function abe(){
            console.log("abebe is this part")
           }
          
            abe()
   }
   
)();

;(
   function(){
      function abe(){
         console.log("another abe is here")
      }
      abe()
   }
)();



