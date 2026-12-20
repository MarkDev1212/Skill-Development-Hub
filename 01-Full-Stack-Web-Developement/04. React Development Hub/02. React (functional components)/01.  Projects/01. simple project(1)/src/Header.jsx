import React from 'react'
import { Component } from 'react'
import aura from './assets/aura.jpg'
function Header() {
  return (
    <>
       <div class="text-3xl text-center border border-grey px-2 py-3 bg-black " >
         <img src={aura} alt="" class="w-[55px] ml-[0%]" />
         
       </div>
    </>
  )
}

export default Header