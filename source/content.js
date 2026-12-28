/* Facts shared by all pages. The words are in i18n/<language>.txt. Edit, then rebuild. */
export const SITE = 'https://mosquetour.com';

/* Leave blank to hide. Fill in when real, and it appears in the footer and search data. */
export const CONTACT = { phone: '', email: '' };

/* Paste a video address (mp4 file) to bring back the "Watch video" button. */
export const VIDEO_URL = '';

export const MAP_URL = 'https://www.google.com/maps/search/?api=1&query=Badriya%20Nasser%20Al-Jeyan%20Mosque%20Salmiya&query_place_id=ChIJL1eRheCdzz8RSmzdhPQZMvI';
export const GEO = { lat: 29.337905, lng: 48.0697651 };

/* Website languages, in the order shown in the picker. English is the main address, the rest are folders. */
export const LANGS = [
  ['en', 'English', 'EN'], ['ar', 'العربية', 'عربي'], ['hi', 'हिन्दी', 'हिन्दी'], ['ur', 'اردو', 'اردو'], ['tl', 'Filipino', 'FIL'],
].map(([code, name, short]) => ({ code, name, short, dir: ['ar', 'ur', 'fa'].includes(code) ? 'rtl' : 'ltr' }));

/* Languages a guide can be requested in: [value the booking system stores, code]. */
export const TOUR_LANGS = [['English', 'en'], ['Arabic', 'ar'], ['Urdu', 'ur'], ['French', 'fr'], ['Spanish', 'es'], ['Tagalog', 'tl'], ['Bahasa', 'id'], ['Turkish', 'tr']];

/* Captions are p1 to p11 in the language files, in this order. The first five show on phones. */
export const GALLERY = [
  { id: 'mosque-night', size: 'wide', color: '#40404f' },
  { id: 'minaret', size: 'tall', color: '#a0aaba' },
  { id: 'carved-door', size: '', color: '#8e7462' },
  { id: 'dome-calligraphy', size: '', color: '#a07350' },
  { id: 'four-minarets', size: 'wide', color: '#b1b3b5' },
  { id: 'stained-glass', size: 'tall', color: '#837173' },
  { id: 'dome', size: 'tall', color: '#86695d' },
  { id: 'entrance-inscription', size: '', color: '#928b84' },
  { id: 'minbar', size: '', color: '#927f69' },
  { id: 'tile-panels', size: '', color: '#9e8778' },
  { id: 'reflection', size: '', color: '#a2988a' },
];

/* [value the booking system stores, country, Arabic label] */
export const NATIONALITIES = [
  ['Kuwaiti', 'KW', 'كويتي'], ['Saudi', 'SA', 'سعودي'], ['Emirati', 'AE', 'إماراتي'], ['Qatari', 'QA', 'قطري'],
  ['Bahraini', 'BH', 'بحريني'], ['Omani', 'OM', 'عُماني'], ['Egyptian', 'EG', 'مصري'], ['Jordanian', 'JO', 'أردني'],
  ['Lebanese', 'LB', 'لبناني'], ['Syrian', 'SY', 'سوري'], ['Iraqi', 'IQ', 'عراقي'], ['Palestinian', 'PS', 'فلسطيني'],
  ['Pakistani', 'PK', 'باكستاني'], ['Indian', 'IN', 'هندي'], ['Bangladeshi', 'BD', 'بنغلاديشي'], ['Filipino', 'PH', 'فلبيني'],
  ['British', 'GB', 'بريطاني'], ['American', 'US', 'أمريكي'], ['Canadian', 'CA', 'كندي'], ['Australian', 'AU', 'أسترالي'],
  ['French', 'FR', 'فرنسي'], ['German', 'DE', 'ألماني'], ['Spanish', 'ES', 'إسباني'], ['Turkish', 'TR', 'تركي'],
  ['Indonesian', 'ID', 'إندونيسي'], ['Malaysian', 'MY', 'ماليزي'], ['Other', '', 'أخرى'],
];
/* "Other" in the remaining languages. */
export const OTHER = { hi: 'अन्य', ur: 'دیگر', tl: 'Iba pa' };

/* Dialling codes. The code is what the booking system receives. */
export const CODES = [
  ['+965', 'KW'], ['+91', 'IN'], ['+20', 'EG'], ['+880', 'BD'], ['+63', 'PH'], ['+963', 'SY'], ['+94', 'LK'], ['+977', 'NP'], ['+966', 'SA'], ['+92', 'PK'],
  ['+98', 'IR'], ['+971', 'AE'], ['+974', 'QA'], ['+973', 'BH'], ['+968', 'OM'], ['+962', 'JO'], ['+961', 'LB'], ['+964', 'IQ'], ['+970', 'PS'],
  ['+62', 'ID'], ['+60', 'MY'], ['+90', 'TR'], ['+44', 'GB'], ['+1', 'US', 'CA'], ['+61', 'AU'], ['+33', 'FR'], ['+49', 'DE'], ['+34', 'ES'],
  ['+39', 'IT'], ['+31', 'NL'], ['+86', 'CN'], ['+81', 'JP'], ['+82', 'KR'], ['+27', 'ZA'],
];
