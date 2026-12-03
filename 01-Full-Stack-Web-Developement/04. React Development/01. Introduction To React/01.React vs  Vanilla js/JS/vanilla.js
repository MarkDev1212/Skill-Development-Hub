const fruit = ["apple", "mango", "avocado"];
   let x =0;
  setInterval(()=> {
    fruit[0] = x%2 == 0 ? "orange":"banana";
    let forCss = fruit[0] == "banana"? "yellow" :"orenge";
    document.getElementById("formjs").innerHTML = `
    <ul>
        <li class=${forCss}> ${fruit[0]} </li>
        <li>${fruit[1]}</li>
        <li>${fruit[2]}</li>

    </ul>
   
    
    `;
     x++

},3000 )
