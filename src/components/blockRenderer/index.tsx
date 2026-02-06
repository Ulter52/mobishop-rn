import React from 'react';

import BannerImage from './bannerImage';
import HeroSlider from './heroSlider';
import CategoryGrid from './categoryGrid';
import CategorySlide from './categorySlide';
import ProductGrid from './productGrid';
import ProductSlide from './productSlide';

type Block = {
  name: string;
  type: string;
  values: { [key: string]: any };
};

// 1. Define the type for the onNavigate function for type safety.
type OnNavigate = (linkType: 'item_group' | 'item', linkData: string) => void;

// 2. Update BlockRenderer's props to accept the onNavigate function.
export default function BlockRenderer({ block, onNavigate }: { block: Block, onNavigate: OnNavigate }) {

  const { values } = block;

  // Now, pass props to the appropriate child components.
  switch (block.type) {
    case 'Hero Slider':
    case 'Hero Banner':
    case 'Mobile Hero Slider':
      // We can add navigation to HeroSlider later by passing onNavigate
      return <HeroSlider values={values} onNavigate={onNavigate}  />;

    case 'Mobile Category Slide':
      // We can add navigation to CategorySlide later by passing onNavigate
      return <CategorySlide values={values} onNavigate={onNavigate}  />;

    case 'Mobile Category Grid':
      // We can add navigation to CategoryGrid later by passing onNavigate
      return <CategoryGrid values={values} onNavigate={onNavigate}  />;

    case 'Mobile Banner Image':
      // 3. Pass the onNavigate function ONLY to BannerImage.
      return <BannerImage values={values} onNavigate={onNavigate} />;

    case 'Mobile Item Grid':
      return <ProductGrid values={values} onNavigate={onNavigate}  />;

    case 'Mobile Item Slide':
      return <ProductSlide values={values} onNavigate={onNavigate}  />;

    default:
      return null;
  }
}
