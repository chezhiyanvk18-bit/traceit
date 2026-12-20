import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Discover from './pages/Discover.jsx';
import ReportItem from './pages/ReportItem.jsx';
import ItemDetails from './pages/ItemDetails.jsx';
import MyReports from './pages/MyReports.jsx';
import Profile from './pages/Profile.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<Navigate to="/discover" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/discover" element={<Discover />} />
            <Route path="/report" element={<ReportItem />} />
            <Route path="/items/:id" element={<ItemDetails />} />
            <Route path="/my-reports" element={<MyReports />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="*" element={<p className="empty">That page doesn't exist.</p>} />
        </Routes>
      </main>
    </>
  );
}
