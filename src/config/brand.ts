export const USE_PROFILE_CONTACTS = false;
export const SHOW_TEAM_CONTACTS = false;
export const PROJECT_PHOTOS_ARE_ACTUAL = false;

export const BRAND = {
  displayEn: 'Aqar Land',
  displayAr: 'عقار لاند',
  legalEn: 'Aqarland Contracting & Transporting Est.',
  legalAr: 'مؤسسة عقارلاند للمقاولات العامة والنقل',
  domain: 'https://aqarland.ae',
  cityEn: 'Abu Dhabi',
  cityAr: 'أبوظبي',
  countryEn: 'United Arab Emirates',
  countryAr: 'الإمارات العربية المتحدة',
  locationEn: 'Abu Dhabi, UAE',
  locationAr: 'أبوظبي، الإمارات العربية المتحدة',
  coordinates: {
    lat: 24.4538818,
    lng: 54.3922035,
  },
  googleMapsUrl: 'https://maps.app.goo.gl/1CVtL5QgVxYEXERf8',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61568482734458',
    instagram: 'https://www.instagram.com/aqarland195/',
    twitter: 'https://x.com/AqarLand195',
  },
} as const;

export interface ContactChannelSet {
  landline: string;
  landlineTel: string;
  mobile: string;
  mobileTel: string;
  whatsappDigits: string;
  whatsappUrl: string;
  email: string;
  emailMailto: string;
  addressEn: string;
  addressAr: string;
  poBox?: string;
}

export const PRIMARY_CONTACTS: ContactChannelSet = {
  landline: '+971 2 658 8909',
  landlineTel: 'tel:+97126588909',
  mobile: '+971 50 475 4070',
  mobileTel: 'tel:+971504754070',
  whatsappDigits: '971504754070',
  whatsappUrl: 'https://wa.me/971504754070',
  email: 'info@aqarland.ae',
  emailMailto: 'mailto:info@aqarland.ae',
  addressEn: 'Abu Dhabi, United Arab Emirates',
  addressAr: 'أبوظبي، الإمارات العربية المتحدة',
};

export const ALTERNATE_PROFILE_CONTACTS: ContactChannelSet = {
  landline: '+971 2 884 8213',
  landlineTel: 'tel:+97128848213',
  mobile: '+971 50 998 1089',
  mobileTel: 'tel:+971509981089',
  whatsappDigits: '971509981089',
  whatsappUrl: 'https://wa.me/971509981089',
  email: 'info@aqarland.ae',
  emailMailto: 'mailto:info@aqarland.ae',
  addressEn: 'P.O. Box 77171, Abu Dhabi, UAE',
  addressAr: 'ص.ب 77171، أبوظبي، الإمارات العربية المتحدة',
  poBox: '77171',
};

export interface TeamContactMember {
  id: string;
  nameEn: string;
  nameAr: string;
  roleEn: string;
  roleAr: string;
  phone: string;
  phoneTel: string;
}

// Stored from company profile; not rendered unless SHOW_TEAM_CONTACTS is set to true.
export const TEAM_CONTACTS: TeamContactMember[] = [
  {
    id: 'tariq',
    nameEn: 'Tariq Al Nuaimi',
    nameAr: 'طارق النعيمي',
    roleEn: 'Managing Director',
    roleAr: 'المدير العام',
    phone: '+971 50 998 1089',
    phoneTel: 'tel:+971509981089',
  },
  {
    id: 'mohammed',
    nameEn: 'Mohammed Al Dhaheri',
    nameAr: 'محمد الظاهري',
    roleEn: 'Operations Management',
    roleAr: 'إدارة العمليات',
    phone: '+971 50 475 4070',
    phoneTel: 'tel:+971504754070',
  },
  {
    id: 'khalifa',
    nameEn: 'Khalifa Al Mansoori',
    nameAr: 'خليفة المنصوري',
    roleEn: 'Project Supervision',
    roleAr: 'الإشراف على المشاريع',
    phone: '+971 2 884 8213',
    phoneTel: 'tel:+97128848213',
  },
];

export function getActiveContacts(): ContactChannelSet {
  return USE_PROFILE_CONTACTS ? ALTERNATE_PROFILE_CONTACTS : PRIMARY_CONTACTS;
}
