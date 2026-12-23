import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CompressImagePage } from './pages/CompressImagePage';
import { ConvertJpgToWebpPage } from './pages/ConvertJpgToWebpPage';
import { CropImagePage } from './pages/CropImagePage';
import { HomePage } from './pages/HomePage';
import { PngToJpgPage } from './pages/PngToJpgPage';
import { ResizeImagePage } from './pages/ResizeImagePage';
import { AboutPage, ContactPage, PrivacyPolicyPage, TermsPage } from './pages/TrustPages';

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/compress-image" element={<CompressImagePage />} />
          <Route path="/resize-image" element={<ResizeImagePage />} />
          <Route path="/convert-jpg-to-webp" element={<ConvertJpgToWebpPage />} />
          <Route path="/png-to-jpg" element={<PngToJpgPage />} />
          <Route path="/crop-image" element={<CropImagePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
