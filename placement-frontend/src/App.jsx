import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import Students from "./pages/Students/Students.jsx";
import Companies from "./pages/Companies/Companies.jsx";
import Placements from "./pages/Placements/Placements.jsx";

// Each URL shows one page
const App = () => {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/placements" element={<Placements />} />
        </Routes>
      </div>
    </>
  );
};

export default App;