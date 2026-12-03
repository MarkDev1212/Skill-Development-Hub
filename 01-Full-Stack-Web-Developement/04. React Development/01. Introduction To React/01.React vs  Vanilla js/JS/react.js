 const root = ReactDOM.createRoot(document.getElementById("formjs"));
 const fruit = ["Apple", "Mango", "Avocado"];
           let  x =0;
 setInterval( ()=>{
       fruit[0] = x%2 == 0
        ? React.createElement("li",{class: "orenge"} ,"Orange")
        : React.createElement("li",{class: "yellow"} ,"Banana");

        const test = React.createElement("ul",null,
            fruit[0],
               React.createElement("li",null,fruit[1]),
               React.createElement("li",null,fruit[2]),


        )

          root.render(test);
        x++;
 },3000)
    
