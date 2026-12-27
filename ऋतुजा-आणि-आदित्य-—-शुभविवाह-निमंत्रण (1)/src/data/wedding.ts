const BASE = import.meta.env.BASE_URL;

export const ART = {
  ganeshPortrait: `${BASE}assets/art/ganesh_portrait.jpg`,
  ganeshLandscape: `${BASE}assets/art/ganesh_landscape.jpg`,
  floralTlRose: `${BASE}assets/art/floral_tl_rose.png`,
  floralTrRose: `${BASE}assets/art/floral_tr_rose.png`,
  floralBlRose: `${BASE}assets/art/floral_bl_rose.png`,
  floralBrRose: `${BASE}assets/art/floral_br_rose.png`,
  floralTlYellow: `${BASE}assets/art/floral_tl_yellow.png`,
  bellsTr: `${BASE}assets/art/bells_tr.png`,
  lotusesBottom: `${BASE}assets/art/lotuses_bottom.png`,
  vivahBg: `${BASE}assets/art/vivah_bg.png`,
  venueTr: `${BASE}assets/art/venue_tr.png`,
  venueBottom: `${BASE}assets/art/venue_bottom.png`,
  venueBottomLeft: `${BASE}assets/art/venue_bottom_left.png`,
  venueBottomRight: `${BASE}assets/art/venue_bottom_right.png`,
} as const;

export const AUDIO_SRC = `${BASE}assets/audio/wedding-music.mp3`;

export const LINKS = {
  googleCalendar:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=%E0%A4%8B%E0%A4%A4%E0%A5%81%E0%A4%9C%E0%A4%BE+%E0%A4%AA%E0%A4%BF%E0%A4%82%E0%A4%97%E0%A4%B3%E0%A5%87+%E0%A4%86%E0%A4%A3%E0%A4%BF+%E0%A4%86%E0%A4%A6%E0%A4%BF%E0%A4%A4%E0%A5%8D%E0%A4%AF+%E0%A4%A6%E0%A4%82%E0%A4%A4%E0%A4%BE%E0%A4%B3%E0%A5%87+%E0%A4%AF%E0%A4%BE%E0%A4%82%E0%A4%9A%E0%A4%BE+%E0%A4%B6%E0%A5%81%E0%A4%AD%E0%A4%B5%E0%A4%BF%E0%A4%B5%E0%A4%BE%E0%A4%B9&dates=20270212T060500Z/20270212T090000Z&ctz=Asia/Kolkata&details=%E0%A4%AE%E0%A5%81%E0%A4%B9%E0%A5%82%E0%A4%B0%E0%A5%8D%E0%A4%A4+%E0%A4%B8%E0%A4%95%E0%A4%BE%E0%A4%B3%E0%A5%80+%E0%A5%A7%E0%A5%A7:%E0%A5%A9%E0%A5%AB+%E0%A4%B5%E0%A4%BE%E0%A4%9C%E0%A4%A4%E0%A4%BE.&location=Madhura+Lawns,+Ravet,+Pimpri-Chinchwad,+Pune,+Maharashtra',
  googleMaps: 'https://maps.app.goo.gl/BUa3aa4LqDwtmqQ5A?g_st=aw',
  whatsappNumber: '919067261927',
  whatsappDisplay: '+91 90672 61927',
} as const;

export const COUPLE = {
  brideFull: 'ऋतुजा पिंगळे',
  groomFull: 'आदित्य दंताळे',
  brideFirst: 'ऋतुजा',
  groomFirst: 'आदित्य',
  weddingDate: 'शुक्रवार, १२ फेब्रुवारी २०२७',
  shortDate: '१२ फेब्रुवारी २०२७',
  venueShort: 'मधुरा लॉन्स, रावेत',
  venueName: 'मधुरा लॉन्स',
  venueAddressLines: [
    'संत तुकाराम महाराज पुलाजवळ (बास्केट ब्रिज),',
    'औंध-रावेत बीआरटीएस रोड, पुनावळे (रावेत),',
    'पिंपरी-चिंचवड, पुणे, महाराष्ट्र - ४११०३३',
  ],
} as const;

export const SHLOKA = {
  heading: 'ॐ श्री गणेशाय नमः',
  line1: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।',
  line2: 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
} as const;

export interface RsvpContact {
  name: string;
  relation: string;
  phoneDisplay: string;
  telHref: string;
}

export const RSVP_CONTACTS: RsvpContact[] = [
  {
    name: 'शिरीषकुमार पिंगळे',
    relation: 'वधूचे वडील',
    phoneDisplay: '+91 7276097696',
    telHref: 'tel:+917276097696',
  },
  {
    name: 'मेघा पिंगळे',
    relation: 'वधूची आई',
    phoneDisplay: '+91 9421017904',
    telHref: 'tel:+919421017904',
  },
  {
    name: 'शुभम पिंगळे',
    relation: 'वधूचा भाऊ',
    phoneDisplay: '+91 9067261927',
    telHref: 'tel:+919067261927',
  },
];

export const SHUBH_VIVAH_EVENT = {
  id: 'shubh-vivah',
  day: '१२',
  dateLine: 'फेब्रुवारी २०२७, शुक्रवार',
  title: 'शुभ विवाह',
  description: 'दोन जीवांच्या नव्या प्रवासाची मंगल सुरुवात',
  time: 'मुहूर्त · सकाळी ११:३५ वाजता',
  venue: 'मधुरा लॉन्स, रावेत, पुणे',
  image: ART.vivahBg,
} as const;

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  layout: 'portrait' | 'landscape' | 'collage';
}

// 7 photos: photo1, photo7, photo3, photo8, photo4, photo5, photo6 (photo2 omitted)
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo1',
    src: `${BASE}assets/gallery/photo1.jpg`,
    alt: 'आदित्यने गुडघ्यावर बसून ऋतुजाला मागणी घालतानाचा खास क्षण',
    caption: 'नव्या प्रवासाची सुंदर कबुली',
    layout: 'portrait',
  },
  {
    id: 'photo7',
    src: `${BASE}assets/gallery/photo7.jpg`,
    alt: 'निळ्या साडीत ऋतुजा आणि पांढऱ्या कुर्त्यात आदित्य यांचे आनंदी छायाचित्र',
    caption: 'सोबतीचा गोडवा आणि हसू',
    layout: 'portrait',
  },
  {
    id: 'photo3',
    src: `${BASE}assets/gallery/photo3.jpg`,
    alt: 'विटांच्या कमानीसमोर एकमेकांकडे पाहून हसणारे ऋतुजा आणि आदित्य',
    caption: 'प्रेमाचे न बोललेले शब्द',
    layout: 'portrait',
  },
  {
    id: 'photo8',
    src: `${BASE}assets/gallery/photo8.jpg`,
    alt: 'झेंडूच्या फुलांच्या सजावटीसमोर पारंपरिक वेशभूषेत ऋतुजा आणि आदित्य',
    caption: 'पारंपरिक सण आणि आनंदाचे रंग',
    layout: 'portrait',
  },
  {
    id: 'photo4',
    src: `${BASE}assets/gallery/photo4.jpg`,
    alt: 'समारंभात हातात हात धरून आनंदाने नाचताना ऋतुजा आणि आदित्य',
    caption: 'आनंदाच्या तालावर एकत्र पाऊल',
    layout: 'portrait',
  },
  {
    id: 'photo5',
    src: `${BASE}assets/gallery/photo5.jpg`,
    alt: 'कुटुंबीय आणि मित्रांच्या साक्षीने सभागृहात प्रवेश करणारे ऋतुजा आणि आदित्य',
    caption: 'आपल्यांच्या साक्षीने खास प्रवेश',
    layout: 'landscape',
  },
  {
    id: 'photo6',
    src: `${BASE}assets/gallery/photo6.jpg`,
    alt: 'ऋतुजा आणि आदित्य यांच्या साखरपुड्याच्या क्षणांचे सुंदर कोलाज',
    caption: 'आठवणींचे सुंदर कोलाज',
    layout: 'collage',
  },
];

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

export function toDevanagari(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => DEVANAGARI_DIGITS[Number(digit)] ?? digit);
}
