// Startpunkt: monterar App-komponenten i <div id="root"> i index.html
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App.jsx"

// Alla stil ligger i App.css, så index.css behövs inte längre
import "./App.css"

// StrictMode kör extra kontroller under utveckling och varnar för vanliga misstag
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App/>
  </StrictMode>
)