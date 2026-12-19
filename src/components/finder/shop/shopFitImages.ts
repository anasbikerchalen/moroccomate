import type { ShopFitImageKey } from '../../../types/shopFit';

import pricingImg from '../../../assets/images/quizzes/shared/quiz_relaxed_1786203315431.webp';
import craftImg from '../../../assets/images/quizzes/shop/shopping_quiz_ceramics.webp';
import luggageImg from '../../../assets/images/quizzes/shop/shopping_quiz_souvenirs.webp';
import workshopImg from '../../../assets/images/quizzes/shop/shopping_category_fallback.webp';
import paymentImg from '../../../assets/images/quizzes/shop/shopping_lifestyle_balanced.webp';
import locationImg from '../../../assets/images/quizzes/shared/quiz_setting_medina_1786376080492.webp';
import essentialsImg from '../../../assets/images/quizzes/shop/shopping_lifestyle_lean.webp';
import accessImg from '../../../assets/images/quizzes/shop/shopping_quiz_leather.webp';

export const SHOP_FIT_BUBBLE_IMAGES: Record<ShopFitImageKey, string> = {
  pricing: pricingImg,
  craft: craftImg,
  luggage: luggageImg,
  workshop: workshopImg,
  payment: paymentImg,
  location: locationImg,
  essentials: essentialsImg,
  access: accessImg,
};
