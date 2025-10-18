import { Routes, Route, BrowserRouter } from "react-router-dom";
import Registration from "./components/Registration";
import Login from "./components/Login";
import Home from "./components/Home";
import Report from "./components/Report";
import FirForm from "./components/FirForm";
import FirView from "./components/FirView";
import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Registration />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/fir-form" element={<FirForm />} />
          <Route path="/fir-form/:id" element={<FirForm />} />
          <Route path="/report" element={<Report />} />
          <Route path="/fir-view/:id" element={<FirView />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;