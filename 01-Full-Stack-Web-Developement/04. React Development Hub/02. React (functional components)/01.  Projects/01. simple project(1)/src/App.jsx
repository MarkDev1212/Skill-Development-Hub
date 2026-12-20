import  ProductCard from './ProductCard/ProductCard'
import Header from './Header'
import aura from './assets/aura.jpg'

import './App.css'

function App() {
  

  return (
    <>
       <Header/>
      <h1 class='text-center text-3xl ml-[15%] font-bold underline'>Functional Component</h1>
      <ProductCard/>
      {/* <ul class="flex space-x-10 pl-10 justify-betewen text-gray-700 " >
        <li>apple</li>
        <li>mango</li>
        <li>banana</li>
      </ul>
      <div class="grid grid-cols-12 gap-4  mx-4  ">
  <div class="border col-span-4">1</div><div class="border col-span-4">2</div><div class="border col-span-4">3</div>
</div>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div class="border p-4 rounded-lg">
    <div class="flex justify-between mt-4">
      <h2 class="font-bold">Modern Chair</h2>
      <p class="text-gray-500">$129.99</p>
    </div>
  </div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">...</div> */}
    </>
  )
}

export default App
