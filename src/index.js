import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { GateProvider } from "./app/store/GateStore";

// global styles (keep your index.css or swap to your styles files)
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
  <GateProvider>
    <App />
  </GateProvider>
</BrowserRouter>
);
