import React from "react";
import "./App.css";
import Class1 from "./Class1/Class1";

import Class1State from "./Class1/Class1State";

import EmployeeSalary from "./Class1/EmployeeSalary";

import FunctionalLifeCycle from "./Class2/FunctionalLifeCycle";
import HandlerEvent from  "./Class2/HandlerEvent";
import ListRendering from "./Class2/ListRendering";
import Userlist from "./Class3/Userlist";

function App() {

  const myname = "Welcome to React";

  return (

    <div className="App">

      <h1>{myname}</h1>

      <Class1 />

      <Class1State />

      <EmployeeSalary />

      <FunctionalLifeCycle />
      <HandlerEvent/>
      <ListRendering/>
      <Userlist/>

    </div>

  );

}

export default App;
