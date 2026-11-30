import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Playground from './pages/Playground';
import ModelsPage from './pages/Models';
// import DocsPage from './pages/Docs';
// import AboutPage from './pages/About';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/models" element={<ModelsPage />} />
          {/* <Route path="/docs" element={<DocsPage />} /> */}
          {/* <Route path="/about" element={<AboutPage />} /> */}
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
