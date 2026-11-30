
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import { useEffect } from 'react';

import Home from './pages/Home';
import Showroom from './pages/Showroom';
import ProductDetail from './pages/ProductDetail';
import PolicyPage from './pages/PolicyPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))
        ?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/product/:productId"
          element={<ProductDetail />}
        />

        <Route
          path="/preview/:collectionId"
          element={<ProductDetail />}
        />

        <Route
          path="/policy/:policyId"
          element={<PolicyPage />}
        />

        <Route
          path="/:collectionId"
          element={<Showroom />}
        />
      </Routes>
    </BrowserRouter>
  );
}
