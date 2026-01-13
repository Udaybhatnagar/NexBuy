import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import MovingBar from "./components/Movingbar";
import Hero from "./components/Hero";
import CartPage from "./components/CartPage";
import ProductSection from "./components/ProductSection";
import ProductPage from "./pages/ProductPage";
import Footer from "./components/Footer";
import CheckoutPage from "./components/CheckoutPage";

function App() {
  return (
    <BrowserRouter>
      <MovingBar />
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <ProductSection />
            </>
          }
        />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage/>} />

      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
