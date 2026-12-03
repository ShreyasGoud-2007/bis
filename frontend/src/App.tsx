import { Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import StandardsPage from './pages/StandardsPage';
import StandardDetailPage from './pages/StandardDetailPage';
import TestingPage from './pages/TestingPage';
import CertificationPage from './pages/CertificationPage';
import DocumentsPage from './pages/DocumentsPage';
import LaboratoriesPage from './pages/LaboratoriesPage';
import LaboratoryDetailPage from './pages/LaboratoryDetailPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:id" element={<ProductDetailPage />} />
        <Route path="standards" element={<StandardsPage />} />
        <Route path="standards/:id" element={<StandardDetailPage />} />
        <Route path="testing" element={<TestingPage />} />
        <Route path="certification" element={<CertificationPage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="laboratories" element={<LaboratoriesPage />} />
        <Route path="laboratories/:id" element={<LaboratoryDetailPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
