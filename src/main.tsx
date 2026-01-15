
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/globals.css"; 
import { BrowserRouter } from "react-router-dom";

// Get the root div from index.html
const container = document.getElementById("root");

if (!container) {
  throw new Error("Root container not found");
}

// Create React root
const root = createRoot(container);

root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
