import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import ProtectedRoute from './components/ProtectedRoute';
import StructuredData from './components/StructuredData';

const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const SnippetDetail = lazy(() => import('./pages/SnippetDetail'));
const SnippetEditor = lazy(() => import('./pages/SnippetEditor'));
const Search = lazy(() => import('./pages/Search'));
const Collections = lazy(() => import('./pages/Collections'));
const CollectionDetail = lazy(() => import('./pages/CollectionDetail'));
const Profile = lazy(() => import('./pages/Profile'));
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
  const basename = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

  useEffect(() => {
    // If accessed directly at domain root while configured with a base path, redirect smoothly
    if (basename && window.location.pathname === '/') {
      window.location.replace(basename + '/');
    }
  }, [basename]);

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <ToastProvider>
            <Router basename={basename}>
              <StructuredData />
              <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white antialiased selection:bg-[#C6FF34] selection:text-black dark:selection:bg-[#7E3BED] dark:selection:text-white">
                <Navbar />
              <Suspense fallback={
                <div className="min-h-[60vh] flex items-center justify-center">
                  <div className="w-10 h-10 border-2 border-[#7E3BED] dark:border-[#C6FF34] border-t-transparent dark:border-t-transparent rounded-full animate-spin" />
                </div>
              }>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/home" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/search" element={<Search />} />
                  <Route path="/collections" element={<Collections />} />
                  <Route path="/collections/:id" element={<CollectionDetail />} />
                  <Route path="/snippets/:id" element={<SnippetDetail />} />
                  <Route path="/profile" element={
                    <ProtectedRoute><Profile /></ProtectedRoute>
                  } />
                  <Route path="/create" element={
                    <ProtectedRoute><SnippetEditor /></ProtectedRoute>
                  } />
                  <Route path="/snippets/:id/edit" element={
                    <ProtectedRoute><SnippetEditor /></ProtectedRoute>
                  } />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
              <Footer />
              <Toast />
            </div>
          </Router>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  </ErrorBoundary>
  );
}

export default App;
