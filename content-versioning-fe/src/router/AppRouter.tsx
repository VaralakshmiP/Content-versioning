import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import {ReviewArticle} from '../components/Editor/ReviewArticle';
import {AdminPanel} from '../components/AdminPanel';
import { WriteArticle } from '../components/Freelancer/WriteArticle';
import { Dashboard } from '../components/Dashboard/Dashboard';
import { Login } from '../components/Login/Login';

function AppRouter() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={user ? <Dashboard /> : <Login />} />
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
