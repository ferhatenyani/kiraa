import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Categories from './pages/Categories';
import ItemDetails from './pages/ItemDetails';
import Profile from './pages/Profile';
import RenterProfile from './pages/RenterProfile';
import Messages from './pages/Messages';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/categories/:categorySlug" element={<Categories />} />
            <Route path="/items/:itemId" element={<ItemDetails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/renter/:renterId" element={<RenterProfile />} />
            <Route path="/messages" element={<Messages />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;
