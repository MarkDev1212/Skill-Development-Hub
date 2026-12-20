 import './st.css'
import  { Component } from 'react'

export default class Students extends Component {
     
  render() {
      let {name,age,department,group,firstCard,color} = this.props;
    return (
     <>
     <div className={`card ${firstCard} `}>
      <h3>Student Information</h3>
     <p>Name: {name} </p>
     <p>Age: {age} </p>
     <p>Department: {department} </p>
     <p>Group:{group} </p>
     </div>
     
     </>
    )
  }
}
