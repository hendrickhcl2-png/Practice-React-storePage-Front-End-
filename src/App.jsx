import { Routes, Route } from "react-router";
import Homepage from "./pages/HomePage.jsx";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route index element=<Homepage /> />
      <Route path="checkout" element={<div>Test Checout Page</div>} />
    </Routes>
  );
}

export default App;
