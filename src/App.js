// src/App.js
import React from "react";
import OrgChart from "./components/OrgChart";
import orgData from "./data/orgData";
import "./App.css";


function App() {
  return (
    <div className="App">
      <h1>ORGANIZATION HIERARCHY CHART for ADM JoinFlex </h1>
      <OrgChart data={orgData} />

    </div>
  );
}

export default App;
