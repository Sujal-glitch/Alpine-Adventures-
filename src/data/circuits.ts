import { CircuitPackage } from '../utils/tripPlanner';
import { SIKKIM_CIRCUITS } from './sikkimCircuits';
import { MEGHALAYA_CIRCUITS } from './meghalayaCircuits';
import { BHUTAN_CIRCUITS } from './bhutanCircuits';
import { ARUNACHAL_CIRCUITS } from './arunachalCircuits';

export const HERO_IMAGE_SRC = '/src/assets/images/hero_eastern_himalayas_1795767043243.jpg';

export const ALL_CIRCUITS: CircuitPackage[] = [
  ...SIKKIM_CIRCUITS,
  ...MEGHALAYA_CIRCUITS,
  ...BHUTAN_CIRCUITS,
  ...ARUNACHAL_CIRCUITS,
];
