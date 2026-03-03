export interface Service {
  id: string;
  nameEn: string;
  nameAr: string;
  price: number;
  durationEn: string;
  durationAr: string;
}

export interface NursingTier {
  tier: 1 | 2 | 3;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  timeEn: string;
  timeAr: string;
  priceFrom: number;
  tagEn: string;
  tagAr: string;
  color: string;
  services: Service[];
}

export const nursingTiers: NursingTier[] = [
  {
    tier: 1,
    nameEn: "Tier 1 — Quick Services",
    nameAr: "المستوى الأول — خدمات سريعة",
    descEn: "Injections, wound care, IV drip, vitals check",
    descAr: "حقن، عناية بالجروح، محاليل وريدية، قياس المؤشرات الحيوية",
    timeEn: "30-60 min",
    timeAr: "٣٠-٦٠ دقيقة",
    priceFrom: 200,
    tagEn: "MOST POPULAR",
    tagAr: "الأكثر طلباً",
    color: "#10B981",
    services: [
      { id: "n1-01", nameEn: "IM/IV Injection", nameAr: "حقن عضلي/وريدي", price: 250, durationEn: "30 min", durationAr: "٣٠ دقيقة" },
      { id: "n1-02", nameEn: "Wound Dressing", nameAr: "تضميد الجروح", price: 300, durationEn: "30-45 min", durationAr: "٣٠-٤٥ دقيقة" },
      { id: "n1-03", nameEn: "IV Drip / Infusion", nameAr: "محلول وريدي", price: 350, durationEn: "45-60 min", durationAr: "٤٥-٦٠ دقيقة" },
      { id: "n1-04", nameEn: "Vitals Check", nameAr: "قياس المؤشرات الحيوية", price: 200, durationEn: "20 min", durationAr: "٢٠ دقيقة" },
      { id: "n1-05", nameEn: "Blood Draw", nameAr: "سحب عينة دم", price: 250, durationEn: "15-20 min", durationAr: "١٥-٢٠ دقيقة" },
      { id: "n1-06", nameEn: "Catheter Care", nameAr: "العناية بالقسطرة", price: 300, durationEn: "30 min", durationAr: "٣٠ دقيقة" },
    ],
  },
  {
    tier: 2,
    nameEn: "Tier 2 — Shift-Based Care",
    nameAr: "المستوى الثاني — رعاية بالنوبات",
    descEn: "4-hour, 8-hour, 12-hour nursing shifts",
    descAr: "نوبات تمريض ٤ و ٨ و ١٢ ساعة",
    timeEn: "4-12 hours",
    timeAr: "٤-١٢ ساعة",
    priceFrom: 800,
    tagEn: "",
    tagAr: "",
    color: "#3B82F6",
    services: [
      { id: "n2-01", nameEn: "4-Hour Shift", nameAr: "نوبة ٤ ساعات", price: 800, durationEn: "4 hours", durationAr: "٤ ساعات" },
      { id: "n2-02", nameEn: "8-Hour Shift", nameAr: "نوبة ٨ ساعات", price: 1200, durationEn: "8 hours", durationAr: "٨ ساعات" },
      { id: "n2-03", nameEn: "12-Hour Shift", nameAr: "نوبة ١٢ ساعة", price: 1500, durationEn: "12 hours", durationAr: "١٢ ساعة" },
    ],
  },
  {
    tier: 3,
    nameEn: "Tier 3 — Specialized Care",
    nameAr: "المستوى الثالث — رعاية متخصصة",
    descEn: "Post-operative, ICU, hospice, ostomy care",
    descAr: "ما بعد العمليات، عناية مركزة، رعاية تلطيفية",
    timeEn: "8-24 hours",
    timeAr: "٨-٢٤ ساعة",
    priceFrom: 1500,
    tagEn: "SPECIALIST",
    tagAr: "متخصص",
    color: "#6366F1",
    services: [
      { id: "n3-01", nameEn: "Post-Operative Care", nameAr: "رعاية ما بعد العمليات", price: 1500, durationEn: "8-12 hours", durationAr: "٨-١٢ ساعة" },
      { id: "n3-02", nameEn: "Post-ICU Care", nameAr: "رعاية ما بعد العناية المركزة", price: 1800, durationEn: "12 hours", durationAr: "١٢ ساعة" },
      { id: "n3-03", nameEn: "24-Hour Nursing", nameAr: "تمريض ٢٤ ساعة", price: 2500, durationEn: "24 hours", durationAr: "٢٤ ساعة" },
    ],
  },
];

export interface ServiceCategory {
  id: string;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  icon: string;
  color: string;
  isAvailable: boolean;
}

export const serviceCategories: ServiceCategory[] = [
  { id: "nursing", nameEn: "Nursing", nameAr: "تمريض", descEn: "On-demand care", descAr: "رعاية فورية", icon: "Heart", color: "#3B82F6", isAvailable: true },
  { id: "doctor", nameEn: "Doctor Visit", nameAr: "زيارة طبيب", descEn: "Home consultations", descAr: "استشارات منزلية", icon: "Stethoscope", color: "#10B981", isAvailable: true },
  { id: "pharmacy", nameEn: "Pharmacy", nameAr: "صيدلية", descEn: "Medication delivery", descAr: "توصيل الأدوية", icon: "Pill", color: "#F59E0B", isAvailable: true },
  { id: "physiotherapy", nameEn: "Physiotherapy", nameAr: "علاج طبيعي", descEn: "Home sessions", descAr: "جلسات منزلية", icon: "Activity", color: "#8B5CF6", isAvailable: true },
  { id: "elder_care", nameEn: "Elder Care", nameAr: "رعاية كبار السن", descEn: "Care packages", descAr: "باقات رعاية", icon: "Users", color: "#EC4899", isAvailable: true },
  { id: "lab", nameEn: "Lab Tests", nameAr: "تحاليل طبية", descEn: "Sample collection", descAr: "سحب عينات", icon: "TestTube", color: "#14B8A6", isAvailable: false },
];
