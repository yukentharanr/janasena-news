// API Configuration
export const API_URL = 'http://192.168.81.147:5000/api'; // Change to your computer's IP address
export const BASE_URL = 'http://192.168.81.147:5000'; // Base URL for shareable links

// App Configuration
export const APP_NAME = 'JanaSena News';
export const APP_VERSION = '1.0.0';

// Pagination
export const POSTS_PER_PAGE = 10;

// Media
export const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
export const MAX_VIDEO_SIZE = 100 * 1024 * 1024; // 100MB

// Social Media Share URLs
export const SHARE_URLS = {
  facebook: 'https://www.facebook.com/sharer/sharer.php?u=',
  twitter: 'https://twitter.com/intent/tweet?url=',
  whatsapp: 'whatsapp://send?text=',
};

export default {
  API_URL,
  BASE_URL,
  APP_NAME,
  APP_VERSION,
  POSTS_PER_PAGE,
  MAX_IMAGE_SIZE,
  MAX_VIDEO_SIZE,
  SHARE_URLS,
};
