import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FirebaseProvider } from '@/src/components/FirebaseProvider';
import { Toaster } from '@/components/ui/sonner';
import Layout from '@/src/components/Layout';
import Home from '@/src/pages/Home';
import About from '@/src/pages/About';
import Stories from '@/src/pages/Stories';
import Blog from '@/src/pages/Blog';
import Dashboard from '@/src/pages/Dashboard';
import Community from '@/src/pages/Community';
import Emergency from '@/src/pages/Emergency';
import Auth from '@/src/pages/Auth';

export default function App() {
  return (
    <Router>
      <FirebaseProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/community" element={<Community />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </Layout>
        <Toaster />
      </FirebaseProvider>
    </Router>
  );
}
