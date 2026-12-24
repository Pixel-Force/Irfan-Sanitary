/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InquiryProvider } from './context/InquiryContext';
import { Header } from './components/Header';
import { HeroAndTrust } from './components/HeroAndTrust';
import { AboutSection } from './components/AboutSection';
import { FinishPairingStudio } from './components/FinishPairingStudio';
import { ProductCatalog } from './components/ProductCatalog';
import { SolutionsSections } from './components/SolutionsSections';
import { GallerySection } from './components/GallerySection';
import { BusinessSections } from './components/BusinessSections';
import { ContactAndFooter } from './components/ContactAndFooter';
import { InquiryDrawer } from './components/InquiryDrawer';

export default function App() {
  return (
    <InquiryProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#111111]">
        <Header />
        <main className="flex-1">
          <HeroAndTrust />
          <AboutSection />
          <FinishPairingStudio />
          <ProductCatalog />
          <SolutionsSections />
          <GallerySection />
          <BusinessSections />
        </main>
        <ContactAndFooter />
        <InquiryDrawer />
      </div>
    </InquiryProvider>
  );
}
