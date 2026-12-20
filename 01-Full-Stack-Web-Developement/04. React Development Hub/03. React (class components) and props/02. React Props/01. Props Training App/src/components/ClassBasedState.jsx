
import React, { Component } from 'react'

export default class ClassBasedState extends Component {
    constructor(){
          super();
          this.state={
            state1: 0,
            state2 : "hello there this is state."
          }
    }
  render() {
    return (
      <>
           <h1>class based state</h1>
           
           <h2>count: {this.state.state1}</h2>
           <button onClick={()=> this.setState({state1: this.state.state1 + 1})}> click me</button>
      </>
    )
  }
}
