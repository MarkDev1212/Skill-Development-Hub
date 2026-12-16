import  { Component } from 'react'


export default class Stu extends Component {
   
  render() {
     let {name} =  this.props;
    return (
        
     <>
      <h1>This is Props</h1>
      <p>Name: {name}</p></>
      
    )
  }
}
