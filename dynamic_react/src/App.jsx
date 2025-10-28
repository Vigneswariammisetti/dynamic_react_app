import { Component } from "react";
import {CounterApp} from "./components/Dynamic"
export class App extends Component{
  render(){
    return <>
    <h1>Counter Application</h1>
    <CounterApp/>
    {/* <Message/> */}
    </>
  }
}