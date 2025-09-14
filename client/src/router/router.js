import { Routes, Route } from "react-router-dom";
import Guidebook from "../pages/Guidebook";
import About from "../pages/About";
import ProductPage from "../pages/ProductPage";


function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Guidebook />} />
      <Route path="/about" element={<About />} />
      <Route path="/product/:id" element={<ProductPage />} />
    </Routes>
  );
}

export default AppRouter;