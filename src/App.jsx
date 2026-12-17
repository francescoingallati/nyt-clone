import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Section from './pages/Section';
import Search from './pages/Search';
import Saved from './pages/Saved';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/section/:slug" element={<Section />} />
          <Route path="/search" element={<Search />} />
          <Route path="/saved" element={<ProtectedRoute><Saved /></ProtectedRoute>}/>
          <Route path="*" element={<p>Pagina non trovata.</p>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;