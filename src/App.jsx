import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import Home from "./components/home";
import Stays from "./components/stays";
import StayDetails from "./pages/StayDetails";
import Resarve from "./components/resarve";
import Reviews from "./components/reviews";
import Services from "./components/services";
import Login from "./components/login";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stays" element={<Stays />} />
        <Route path="/stays/:id" element={<StayDetails />} />
        <Route path="/reserve/:id" element={<Resarve />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/services" element={<Services />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </div>
  );
}