export interface Review {
  id: string;
  patientName: string;
  rating: number;
  comment: string;
  commentAr: string;
  date: string;
}

export interface Provider {
  id: string;
  nameEn: string;
  nameAr: string;
  initials: string;
  roleEn: string;
  roleAr: string;
  specialty: string;
  tier?: 1 | 2 | 3;
  rating: number;
  reviewCount: number;
  priceFrom: number;
  isAvailable: boolean;
  distanceKm: number;
  etaMinutes: number;
  type: "on-call" | "full-time";
  category: "nursing" | "physiotherapy" | "elder_care" | "doctor" | "pharmacy" | "lab";
  credentials: string[];
  yearsExperience: number;
  completedVisits: number;
  bioEn: string;
  bioAr: string;
  reviews: Review[];
  avatarColor: string;
}

export const providers: Provider[] = [
  {
    id: "prov-001",
    nameEn: "Sarah Ahmed",
    nameAr: "سارة أحمد",
    initials: "SA",
    roleEn: "Registered Nurse",
    roleAr: "ممرضة مسجلة",
    specialty: "IM/IV Specialist",
    tier: 1,
    rating: 4.9,
    reviewCount: 127,
    priceFrom: 250,
    isAvailable: true,
    distanceKm: 2.3,
    etaMinutes: 18,
    type: "on-call",
    category: "nursing",
    credentials: ["BSc Nursing — Cairo University", "MOH License #12345"],
    yearsExperience: 6,
    completedVisits: 342,
    bioEn: "Experienced registered nurse specializing in injections, IV therapy, and wound care. Known for gentle technique and patient comfort.",
    bioAr: "ممرضة مسجلة ذات خبرة متخصصة في الحقن والعلاج الوريدي والعناية بالجروح. معروفة بأسلوبها اللطيف وراحة المرضى.",
    avatarColor: "#3B82F6",
    reviews: [
      { id: "r1", patientName: "Ahmed M.", rating: 5, comment: "Very professional and gentle. Highly recommend!", commentAr: "محترفة جداً ولطيفة. أنصح بها بشدة!", date: "2026-02-15" },
      { id: "r2", patientName: "Layla K.", rating: 5, comment: "Quick and painless injection. Best nurse we've had.", commentAr: "حقنة سريعة وبدون ألم. أفضل ممرضة تعاملنا معها.", date: "2026-02-10" },
      { id: "r3", patientName: "Omar S.", rating: 4, comment: "Good service, arrived on time.", commentAr: "خدمة جيدة، وصلت في الموعد.", date: "2026-02-05" },
    ],
  },
  {
    id: "prov-002",
    nameEn: "Mona Ali",
    nameAr: "منى علي",
    initials: "MA",
    roleEn: "Senior Nurse",
    roleAr: "ممرضة أولى",
    specialty: "Shift-Based Care",
    tier: 2,
    rating: 4.8,
    reviewCount: 89,
    priceFrom: 800,
    isAvailable: true,
    distanceKm: 3.1,
    etaMinutes: 25,
    type: "full-time",
    category: "nursing",
    credentials: ["BSc Nursing — Ain Shams University", "MOH License #23456", "ICU Certified"],
    yearsExperience: 10,
    completedVisits: 520,
    bioEn: "Senior nurse with 10 years of hospital and home care experience. Specializes in post-operative and shift-based patient care.",
    bioAr: "ممرضة أولى بخبرة ١٠ سنوات في المستشفيات والرعاية المنزلية. متخصصة في رعاية ما بعد العمليات والنوبات.",
    avatarColor: "#8B5CF6",
    reviews: [
      { id: "r4", patientName: "Hana R.", rating: 5, comment: "Mona took excellent care of my mother during her 12-hour shift.", commentAr: "منى اعتنت بأمي بشكل ممتاز خلال نوبتها.", date: "2026-02-12" },
    ],
  },
  {
    id: "prov-003",
    nameEn: "Dr. Khaled Hassan",
    nameAr: "د. خالد حسن",
    initials: "KH",
    roleEn: "Physiotherapist",
    roleAr: "أخصائي علاج طبيعي",
    specialty: "Orthopedic Rehabilitation",
    rating: 4.7,
    reviewCount: 64,
    priceFrom: 400,
    isAvailable: true,
    distanceKm: 4.2,
    etaMinutes: 30,
    type: "on-call",
    category: "physiotherapy",
    credentials: ["MSc Physiotherapy — Alexandria University", "MOH License #34567"],
    yearsExperience: 8,
    completedVisits: 215,
    bioEn: "Certified physiotherapist specializing in orthopedic and sports rehabilitation. Creates personalized exercise programs for each patient.",
    bioAr: "أخصائي علاج طبيعي معتمد متخصص في إعادة تأهيل العظام والرياضة.",
    avatarColor: "#10B981",
    reviews: [
      { id: "r5", patientName: "Yaya E.", rating: 5, comment: "Dr. Khaled helped me recover from knee surgery. Excellent care!", commentAr: "د. خالد ساعدني في التعافي من جراحة الركبة. رعاية ممتازة!", date: "2026-02-08" },
    ],
  },
  {
    id: "prov-004",
    nameEn: "Dr. Amira Mostafa",
    nameAr: "د. أميرة مصطفى",
    initials: "AM",
    roleEn: "General Practitioner",
    roleAr: "طبيبة عامة",
    specialty: "Family Medicine",
    rating: 4.9,
    reviewCount: 203,
    priceFrom: 500,
    isAvailable: true,
    distanceKm: 1.8,
    etaMinutes: 15,
    type: "on-call",
    category: "doctor",
    credentials: ["MD — Cairo University", "Family Medicine Board Certified", "MOH License #45678"],
    yearsExperience: 12,
    completedVisits: 890,
    bioEn: "Board-certified family medicine doctor with 12 years of experience. Provides comprehensive home consultations for all ages.",
    bioAr: "طبيبة معتمدة في طب الأسرة بخبرة ١٢ عاماً. تقدم استشارات منزلية شاملة لجميع الأعمار.",
    avatarColor: "#F59E0B",
    reviews: [
      { id: "r6", patientName: "Sarah M.", rating: 5, comment: "Dr. Amira is thorough and caring. She took time to explain everything.", commentAr: "د. أميرة دقيقة ومهتمة. أخذت وقتها لشرح كل شيء.", date: "2026-02-18" },
    ],
  },
  {
    id: "prov-005",
    nameEn: "Fatima Salem",
    nameAr: "فاطمة سالم",
    initials: "FS",
    roleEn: "Elder Care Specialist",
    roleAr: "أخصائية رعاية كبار السن",
    specialty: "Geriatric Care",
    tier: 3,
    rating: 4.8,
    reviewCount: 56,
    priceFrom: 1500,
    isAvailable: true,
    distanceKm: 5.0,
    etaMinutes: 35,
    type: "full-time",
    category: "elder_care",
    credentials: ["BSc Nursing — Mansoura University", "Geriatric Care Certificate", "MOH License #56789"],
    yearsExperience: 15,
    completedVisits: 430,
    bioEn: "Specialized in comprehensive elderly care including daily living assistance, medication management, and companionship. 15 years of dedicated geriatric experience.",
    bioAr: "متخصصة في الرعاية الشاملة لكبار السن بما في ذلك المساعدة في الحياة اليومية وإدارة الأدوية والمرافقة.",
    avatarColor: "#EC4899",
    reviews: [
      { id: "r7", patientName: "Ahmed M.", rating: 5, comment: "Fatima is like family to my father now. Excellent geriatric care.", commentAr: "فاطمة أصبحت مثل العائلة لوالدي. رعاية ممتازة لكبار السن.", date: "2026-02-20" },
    ],
  },
  {
    id: "prov-006",
    nameEn: "Dr. Omar El-Sayed",
    nameAr: "د. عمر السيد",
    initials: "OE",
    roleEn: "Pediatrician",
    roleAr: "طبيب أطفال",
    specialty: "Pediatric Medicine",
    rating: 4.9,
    reviewCount: 178,
    priceFrom: 550,
    isAvailable: false,
    distanceKm: 3.5,
    etaMinutes: 28,
    type: "on-call",
    category: "doctor",
    credentials: ["MD — Ain Shams University", "Pediatrics Board Certified", "MOH License #67890"],
    yearsExperience: 9,
    completedVisits: 650,
    bioEn: "Pediatric specialist with a gentle approach to children's healthcare. Expert in infant and childhood illness management.",
    bioAr: "أخصائي أطفال بأسلوب لطيف في الرعاية الصحية للأطفال. خبير في إدارة أمراض الرضع والأطفال.",
    avatarColor: "#6366F1",
    reviews: [],
  },
  {
    id: "prov-007",
    nameEn: "Hoda Ibrahim",
    nameAr: "هدى إبراهيم",
    initials: "HI",
    roleEn: "Nursing Technician",
    roleAr: "فنية تمريض",
    specialty: "Wound Care & Vitals",
    tier: 1,
    rating: 4.6,
    reviewCount: 43,
    priceFrom: 200,
    isAvailable: true,
    distanceKm: 1.5,
    etaMinutes: 12,
    type: "on-call",
    category: "nursing",
    credentials: ["Nursing Diploma — Health Technical Institute", "MOH License #78901"],
    yearsExperience: 4,
    completedVisits: 180,
    bioEn: "Skilled nursing technician specializing in wound dressing, blood draws, and vitals monitoring. Quick and efficient service.",
    bioAr: "فنية تمريض ماهرة متخصصة في تضميد الجروح وسحب الدم ومراقبة المؤشرات الحيوية.",
    avatarColor: "#14B8A6",
    reviews: [],
  },
  {
    id: "prov-008",
    nameEn: "Noura Abdel-Rahman",
    nameAr: "نورة عبد الرحمن",
    initials: "NA",
    roleEn: "Physiotherapist",
    roleAr: "أخصائية علاج طبيعي",
    specialty: "Neurological Rehabilitation",
    rating: 4.8,
    reviewCount: 71,
    priceFrom: 450,
    isAvailable: true,
    distanceKm: 2.8,
    etaMinutes: 22,
    type: "on-call",
    category: "physiotherapy",
    credentials: ["MSc Physiotherapy — Cairo University", "Neuro-rehab Certificate", "MOH License #89012"],
    yearsExperience: 7,
    completedVisits: 290,
    bioEn: "Neurological rehabilitation specialist helping stroke and brain injury patients regain independence through targeted therapy programs.",
    bioAr: "أخصائية إعادة تأهيل عصبي تساعد مرضى السكتة الدماغية وإصابات الدماغ على استعادة استقلالهم.",
    avatarColor: "#F97316",
    reviews: [],
  },
];

export function getProvidersByCategory(category: string): Provider[] {
  return providers.filter((p) => p.category === category && p.isAvailable);
}

export function getProviderById(id: string): Provider | undefined {
  return providers.find((p) => p.id === id);
}
