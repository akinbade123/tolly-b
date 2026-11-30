import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import PlantainChips from './pages/PlantainChips';
import Groundnuts from './pages/Groundnuts';
import Hampers from './pages/Hampers';
import HamperBuilder from './pages/HamperBuilder';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Contact from './pages/Contact';
import Wishlist from './pages/Wishlist';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="plantain-chips" element={<PlantainChips />} />
        <Route path="groundnuts" element={<Groundnuts />} />
        <Route path="hampers" element={<Hampers />} />
        <Route path="build-hamper" element={<HamperBuilder />} />
        <Route path="product/:slug" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="privacy" element={<Legal key="privacy" type="privacy" />} />
        <Route path="terms" element={<Legal key="terms" type="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
