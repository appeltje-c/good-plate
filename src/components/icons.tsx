import BakeryDiningIcon from '@mui/icons-material/BakeryDining';
import CookieIcon from '@mui/icons-material/Cookie';
import DinnerDiningIcon from '@mui/icons-material/DinnerDining';
import GrainIcon from '@mui/icons-material/Grain';
import LunchDiningIcon from '@mui/icons-material/LunchDining';
import NutritionIcon from '@mui/icons-material/Spa';
import SoupKitchenIcon from '@mui/icons-material/SoupKitchen';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import type { ComponentType } from 'react';
import type { Craving, Meal } from '../types';

export const MEAL_ICONS: Record<Meal, ComponentType<SvgIconProps>> = {
  breakfast: BakeryDiningIcon,
  lunch: LunchDiningIcon,
  dinner: DinnerDiningIcon,
  snack: NutritionIcon,
};

export const CRAVING_ICONS: Record<Craving, ComponentType<SvgIconProps>> = {
  sweet: CookieIcon,
  salty: GrainIcon,
  gravy: SoupKitchenIcon,
};
