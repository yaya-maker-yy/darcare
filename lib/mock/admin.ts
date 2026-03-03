export interface ActiveVisit {
  id: string;
  service: string;
  providerName: string;
  patientName: string;
  zone: string;
  status: "en_route" | "in_progress" | "completing";
  eta: number;
  startedAt: string;
}

export interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  message: string;
  messageAr: string;
  time: string;
}

export const adminMetrics = {
  activeVisits: 23,
  providersOnline: 47,
  totalProviders: 62,
  avgEta: 22,
  slaCompliance: 94.2,
  todayBookings: 156,
  todayRevenue: 48250,
  pendingRequests: 5,
};

export const activeVisits: ActiveVisit[] = [
  { id: "av-1", service: "IM Injection", providerName: "Sarah Ahmed", patientName: "Ahmed M.", zone: "Maadi", status: "en_route", eta: 12, startedAt: "2:15 PM" },
  { id: "av-2", service: "8-Hour Shift", providerName: "Mona Ali", patientName: "Layla K.", zone: "Heliopolis", status: "in_progress", eta: 0, startedAt: "8:00 AM" },
  { id: "av-3", service: "Physiotherapy", providerName: "Dr. Khaled Hassan", patientName: "Omar S.", zone: "New Cairo", status: "in_progress", eta: 0, startedAt: "1:00 PM" },
  { id: "av-4", service: "General Consultation", providerName: "Dr. Amira Mostafa", patientName: "Hana R.", zone: "Mohandiseen", status: "en_route", eta: 8, startedAt: "2:20 PM" },
  { id: "av-5", service: "Wound Dressing", providerName: "Hoda Ibrahim", patientName: "Yaya E.", zone: "Maadi", status: "completing", eta: 0, startedAt: "1:45 PM" },
  { id: "av-6", service: "Elder Care", providerName: "Fatima Salem", patientName: "Karim A.", zone: "Zamalek", status: "in_progress", eta: 0, startedAt: "7:00 AM" },
];

export const alerts: Alert[] = [
  { id: "al-1", type: "critical", message: "Provider #P-031 no-show for 14:00 shift in Heliopolis", messageAr: "مقدم الرعاية #P-031 لم يحضر لنوبة 14:00 في مصر الجديدة", time: "2:05 PM" },
  { id: "al-2", type: "warning", message: "Zone C (6th October) coverage below 80% — 2 providers available", messageAr: "تغطية المنطقة C (٦ أكتوبر) أقل من ٨٠٪ — مقدما رعاية متاحان", time: "1:30 PM" },
  { id: "al-3", type: "warning", message: "Average ETA in Nasr City exceeding 40 min SLA", messageAr: "متوسط وقت الوصول في مدينة نصر يتجاوز ٤٠ دقيقة", time: "12:45 PM" },
  { id: "al-4", type: "info", message: "3 new providers completed onboarding today", messageAr: "٣ مقدمي رعاية جدد أكملوا التسجيل اليوم", time: "11:00 AM" },
];

export const zoneUtilization = [
  { zone: "Maadi", zoneAr: "المعادي", providers: 8, activeVisits: 5, utilization: 62 },
  { zone: "Heliopolis", zoneAr: "مصر الجديدة", providers: 10, activeVisits: 7, utilization: 70 },
  { zone: "New Cairo", zoneAr: "القاهرة الجديدة", providers: 12, activeVisits: 6, utilization: 50 },
  { zone: "Mohandiseen", zoneAr: "المهندسين", providers: 6, activeVisits: 3, utilization: 50 },
  { zone: "Nasr City", zoneAr: "مدينة نصر", providers: 7, activeVisits: 5, utilization: 71 },
  { zone: "Zamalek", zoneAr: "الزمالك", providers: 4, activeVisits: 2, utilization: 50 },
  { zone: "6th October", zoneAr: "٦ أكتوبر", providers: 5, activeVisits: 1, utilization: 20 },
];
