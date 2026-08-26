import React from 'react';
import { SeoHelmet } from '../components/ui/SeoHelmet';
import { HeroSection } from '../components/home/HeroSection';
import { TrustFeatures } from '../components/home/TrustFeatures';
import { OccasionSection } from '../components/home/OccasionSection';
import { BestSellersSection } from '../components/home/BestSellersSection';
import { PromoBanner } from '../components/home/PromoBanner';
import { FeaturedCollections } from '../components/home/FeaturedCollections';
import { CustomBouquetSection } from '../components/home/CustomBouquetSection';
import { HowToOrderSection } from '../components/home/HowToOrderSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { InstagramSection } from '../components/home/InstagramSection';
import { NewsletterSection } from '../components/home/NewsletterSection';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenCustomBuilder: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenCustomBuilder,
}) => {
  const handleSelectCategory = (category: string) => {
    onNavigate(`/shop?category=${encodeURIComponent(category)}`);
  };

  return (
    <>
      <SeoHelmet
        title="Lily Florist | Toko Bunga Online untuk Setiap Momen"
        description="Lily Florist menyediakan bouquet bunga cantik dan rangkaian bunga untuk ulang tahun, anniversary, wisuda, pernikahan, dan berbagai momen spesial. Fresh flowers, same day delivery."
        keywords="toko bunga online, florist, bouquet bunga, buket bunga, pesan bunga online, bunga ulang tahun, bunga anniversary, bunga wisuda"
        canonicalPath="/"
      />

      <main className="w-full">
        {/* 3. Hero Section */}
        <HeroSection
          onShopClick={() => onNavigate('/shop')}
          onExploreClick={() => onNavigate('/shop')}
        />

        {/* 4. Trust Features */}
        <TrustFeatures />

        {/* 5. Shop by Occasion */}
        <OccasionSection
          onSelectOccasion={handleSelectCategory}
          onViewAll={() => onNavigate('/shop')}
        />

        {/* 6. Best Sellers */}
        <BestSellersSection
          onNavigateProduct={(slug) => onNavigate(`/product/${slug}`)}
          onViewAllShop={() => onNavigate('/shop')}
        />

        {/* 7. Promotional Banner */}
        <PromoBanner onShopNow={() => onNavigate('/shop')} />

        {/* 8. Featured Collections */}
        <FeaturedCollections
          onSelectCollection={(occasion) => handleSelectCategory(occasion)}
        />

        {/* 9. Custom Bouquet Section */}
        <CustomBouquetSection onOpenCustomBuilder={onOpenCustomBuilder} />

        {/* 10. How to Order */}
        <HowToOrderSection />

        {/* 11. Testimonials */}
        <TestimonialsSection />

        {/* 12. Instagram Gallery */}
        <InstagramSection />

        {/* 13. Newsletter */}
        <NewsletterSection />
      </main>
    </>
  );
};
