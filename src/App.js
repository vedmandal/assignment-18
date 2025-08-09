import React from "react";
import { ThemeProvider } from "./ThemeContext";
import ThemeToggle from "./ThemeToggle";

const App = () => {
  return (
    <ThemeProvider>
      <div className="app">
        <h1>Hi, I am Ved Mandal</h1>
        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
};

export default App;
