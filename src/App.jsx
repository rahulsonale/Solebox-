import { Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Listing from './pages/Listing';
import Bag from './pages/Bag';
import Coupons from './pages/Coupons';
import Checkout from './pages/Checkout';
import Success from './pages/Success';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';

function NotFound() {
  return (
    <div className="container">
      <h1>Wrong aisle.</h1>
      <p>That page doesn't exist.</p>
      <Link to="/" className="btn btn--lime">Back to shop</Link>
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Listing />} />
            <Route path="/bag" element={<Bag />} />
            <Route path="/coupons" element={<Coupons />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/success" element={<Success />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}