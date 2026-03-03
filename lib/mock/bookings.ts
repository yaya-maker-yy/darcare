export interface Booking {
  id: string;
  status: "active" | "upcoming" | "completed" | "cancelled";
  serviceNameEn: string;
  serviceNameAr: string;
  providerNameEn: string;
  providerNameAr: string;
  providerId: string;
  providerInitials: string;
  providerColor: string;
  date: string;
  time: string;
  price: number;
  address: string;
  tier?: number;
  rating?: number;
  category: string;
}

export const mockBookings: Booking[] = [
  {
    id: "bk-001",
    status: "active",
    serviceNameEn: "IM Injection",
    serviceNameAr: "حقن عضلي",
    providerNameEn: "Sarah Ahmed",
    providerNameAr: "سارة أحمد",
    providerId: "prov-001",
    providerInitials: "SA",
    providerColor: "#3B82F6",
    date: "2026-03-03",
    time: "2:30 PM",
    price: 250,
    address: "123 Maadi Street, Apt 4B",
    tier: 1,
    category: "nursing",
  },
  {
    id: "bk-002",
    status: "upcoming",
    serviceNameEn: "Physiotherapy Session",
    serviceNameAr: "جلسة علاج طبيعي",
    providerNameEn: "Dr. Khaled Hassan",
    providerNameAr: "د. خالد حسن",
    providerId: "prov-003",
    providerInitials: "KH",
    providerColor: "#10B981",
    date: "2026-03-05",
    time: "10:00 AM",
    price: 400,
    address: "123 Maadi Street, Apt 4B",
    category: "physiotherapy",
  },
  {
    id: "bk-003",
    status: "completed",
    serviceNameEn: "IV Drip / Infusion",
    serviceNameAr: "محلول وريدي",
    providerNameEn: "Hoda Ibrahim",
    providerNameAr: "هدى إبراهيم",
    providerId: "prov-007",
    providerInitials: "HI",
    providerColor: "#14B8A6",
    date: "2026-02-28",
    time: "4:00 PM",
    price: 350,
    address: "123 Maadi Street, Apt 4B",
    tier: 1,
    rating: 5,
    category: "nursing",
  },
  {
    id: "bk-004",
    status: "completed",
    serviceNameEn: "General Consultation",
    serviceNameAr: "استشارة عامة",
    providerNameEn: "Dr. Amira Mostafa",
    providerNameAr: "د. أميرة مصطفى",
    providerId: "prov-004",
    providerInitials: "AM",
    providerColor: "#F59E0B",
    date: "2026-02-25",
    time: "11:00 AM",
    price: 500,
    address: "123 Maadi Street, Apt 4B",
    rating: 5,
    category: "doctor",
  },
  {
    id: "bk-005",
    status: "completed",
    serviceNameEn: "Wound Dressing",
    serviceNameAr: "تضميد الجروح",
    providerNameEn: "Sarah Ahmed",
    providerNameAr: "سارة أحمد",
    providerId: "prov-001",
    providerInitials: "SA",
    providerColor: "#3B82F6",
    date: "2026-02-20",
    time: "3:00 PM",
    price: 300,
    address: "45 El-Hegaz Street, Heliopolis",
    tier: 1,
    rating: 4,
    category: "nursing",
  },
];
