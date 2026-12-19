
import './App.css'
import Car from "./Component/Car.jsx"
import Header from './Component/Header.jsx'
import ShowCase from './Component/ShowCase.jsx'
import Footer from './Component/Footer.jsx'
function App() {
  

  return (
    <>
      
       
        <div>
           <Header/>
          
          <h1>Get started</h1>
          <p>this is the first react app</p>
          <ul>
            <li>Apple</li>
            <li>Mango</li>
            <li>Avocado</li>
            <a href="#">Click Me</a>
          </ul>
          
           <hr/>
           <br />
           <ShowCase/>
           
           <Car/>
           <br />
          <hr />
          
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tempore eaque dolorum iste vero quia veniam, rem atque nobis magnam doloremque perferendis sed cum consequuntur dolores, quidem, quaerat corrupti voluptate voluptatibus?
        </p>
       
          
         <Car/>
         <br /><br />
          <Footer/>
        </div>
         
       
      

     
    </>
  )
}

export default App
