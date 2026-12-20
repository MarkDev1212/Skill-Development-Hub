
import './App.css'


import Students from './components/Students'
import ClassBasedState from './components/ClassBasedState'
import Stu from './components/Stu'


function App(){

  return (
    <>
       <section className="header"> 
            <h1>Student Information Using React</h1>
           <Students card firstCard="firstCard"  name="Abebe" age="20" group="1"  department="Computer Science" />
           <Students card firstCard="secondCard" name="Kebede" age="23" group="2" department="Information Technology"/>
           <Students card firstCard="thirdCard"  name="Almaz" age="17" group="3"  department="Software Engineer" /> 
           <Stu name="Abebe"/>
            <ClassBasedState />


      </section> 
    </>
  )
}

export default App
