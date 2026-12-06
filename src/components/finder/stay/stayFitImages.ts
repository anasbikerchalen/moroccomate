import type { StayFitImageKey } from '../../../types/stayFit';

import budgetImg from '../../../assets/images/quizzes/sleep/sleep_lifestyle_lean_1787150699512.webp';
import locationImg from '../../../assets/images/quizzes/sleep/sleep_quiz_location_medina_heart.webp';
import roomsImg from '../../../assets/images/quizzes/sleep/sleep_quiz_riad.webp';
import facilitiesImg from '../../../assets/images/quizzes/sleep/sleep_quiz_pool.webp';
import foodImg from '../../../assets/images/quizzes/eat/eat_quiz_breakfast.webp';
import trustImg from '../../../assets/images/quizzes/sleep/sleep_lifestyle_balanced_1787150709928.webp';
import bookingImg from '../../../assets/images/quizzes/sleep/sleep_quiz_hotel.webp';
import moroccoLocalsImg from '../../../assets/images/quizzes/sleep/sleep_quiz_group_family.webp';
import accessibilityImg from '../../../assets/images/quizzes/sleep/sleep_quiz_quiet.webp';
import touristsExtrasImg from '../../../assets/images/quizzes/things/things_quiz_adventure_outdoors.webp';

export const STAY_FIT_BUBBLE_IMAGES: Record<StayFitImageKey, string> = {
  budget: budgetImg,
  location: locationImg,
  rooms: roomsImg,
  facilities: facilitiesImg,
  food: foodImg,
  trust: trustImg,
  booking: bookingImg,
  morocco_locals: moroccoLocalsImg,
  accessibility: accessibilityImg,
  tourists_extras: touristsExtrasImg,
};
