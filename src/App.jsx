import Nav from "./components/Nav";
import Home from "./components/pages/Home";
import Testing from "./components/pages/Testing"
import Result from "./components/pages/Result";
import Select from "./components/pages/Select";
import Summary from "./components/pages/Summary";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <Router>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/testing" element={<Testing />} />
          <Route path="/result" element={<Result />} />
          <Route path="/select" element={<Select/>} />
          <Route path="/summary" element={<Summary/>} />
        </Routes>
        <Analytics />
    </Router>
  );
}

export default App;