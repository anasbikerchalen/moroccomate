import type { CamelGuideTopic } from './sectionGuides';
import camelDirectionsImg from '../assets/images/camel_guide_directions.png';
import camelHoursCostImg from '../assets/images/camel_guide_hours_cost.png';
import camelComfortImg from '../assets/images/camel_guide_comfort.png';
import camelPoliciesImg from '../assets/images/camel_guide_policies.png';
import camelShoppingImg from '../assets/images/camel_guide_shopping.png';
import camelScheduleImg from '../assets/images/camel_guide_schedule.png';

export const CAMEL_GUIDE_IMAGES: Record<CamelGuideTopic, string> = {
  directions: camelDirectionsImg,
  hoursCost: camelHoursCostImg,
  comfort: camelComfortImg,
  policies: camelPoliciesImg,
  shopping: camelShoppingImg,
  schedule: camelScheduleImg,
};
