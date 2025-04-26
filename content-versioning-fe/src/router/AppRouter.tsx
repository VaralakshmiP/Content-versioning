import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import {AdminPanel} from '../components/AdminPanel';
import { Dashboard } from '../components/Dashboard/Dashboard';
import Login from '../components/Login/Login';
import WriteArticle from '../components/Freelancer/WriteArticle';
import ReviewArticle from '../components/Editor/ReviewArticle';
import Register from '../components/Register/Register';

function AppRouter() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={user ? <Dashboard /> : <Login />} />
        <Route path="/register" element={<Register />} />
        {user?.role === 'freelancer' && (
          <>
            <Route path="/write-article" element={<WriteArticle />} />
          </>
        )}
        {user?.role === 'editor' && (
          <>
            <Route path="/review-articles" element={<ReviewArticle />} />
          </>
        )}
        {user?.role === 'admin' && (
          <>
            <Route path="/admin-dashboard" element={<AdminPanel />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
