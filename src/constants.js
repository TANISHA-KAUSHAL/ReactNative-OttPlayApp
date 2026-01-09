import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const SCREEN_WIDTH = width;
export const SCREEN_HEIGHT = height;

export const CARD_WIDTH = 130;
export const CARD_HEIGHT = 195;

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

export const COLORS = {
  background: '#0D0D0D',
  cardBackground: '#2A2A2A',
  primary: '#E50914',
  white: '#FFFFFF',
  textSecondary: '#888',
  textMuted: '#666',
};