import React from "react";
import "./App.css";
import UserProfile from "./components/UserProfile";

function App() {
  return (
    <div>
      <UserProfile userId={1} />
    </div>
  );
}

export default App;
