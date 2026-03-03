"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { useLocaleStore } from "@/lib/store/locale";
import { useAuthStore } from "@/lib/store/auth";
import DarCareLogo from "@/components/icons/DarCareLogo";
import Button from "@/components/ui/Button";

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const { t, locale } = useTranslation();
  const { setLocale } = useLocaleStore();
  const { login } = useAuthStore();
  const router = useRouter();
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Auto-fill OTP for demo purposes
  useEffect(() => {
    if (step === 2) {
      const timer = setTimeout(() => {
        setOtp(["1", "2", "3", "4", "5", "6"]);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const handleLanguageSelect = (lang: "en" | "ar") => {
    setLocale(lang);
    setStep(1);
  };

  const handleSendCode = () => {
    if (phone.length >= 10) {
      setStep(2);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value[value.length - 1];
    }
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join("");
    if (code === "123456") {
      login();
      router.push("/patient");
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-44px)] flex-col items-center justify-center px-6">
      <AnimatePresence mode="wait">
        {/* Step 0: Language Selection */}
        {step === 0 && (
          <motion.div
            key="lang"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="flex w-full flex-col items-center gap-8"
          >
            <DarCareLogo width={200} />
            <h2 className="text-lg font-bold text-slate-900">
              {t("onboarding.language")}
            </h2>
            <div className="flex w-full flex-col gap-3">
              <button
                type="button"
                onClick={() => handleLanguageSelect("en")}
                className="flex items-center justify-center gap-3 rounded-2xl border-2 border-slate-200 bg-white px-6 py-5 text-lg font-semibold text-slate-900 transition-all hover:border-brand-400 hover:bg-brand-50 active:scale-[0.98]"
              >
                <span className="text-2xl">🇬🇧</span>
                English
              </button>
              <button
                type="button"
                onClick={() => handleLanguageSelect("ar")}
                className="flex items-center justify-center gap-3 rounded-2xl border-2 border-slate-200 bg-white px-6 py-5 text-lg font-semibold text-slate-900 transition-all hover:border-brand-400 hover:bg-brand-50 active:scale-[0.98]"
              >
                <span className="text-2xl">🇪🇬</span>
                العربية
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 1: Phone Input */}
        {step === 1 && (
          <motion.div
            key="phone"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="flex w-full flex-col items-center gap-6"
          >
            <DarCareLogo width={160} />
            <div className="text-center">
              <h2 className="text-lg font-bold text-slate-900">
                {t("onboarding.welcome")}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {t("onboarding.tagline_sub")}
              </p>
            </div>

            <div className="w-full">
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                {t("onboarding.phone_label")}
              </label>
              <div className="flex items-center gap-2">
                <div className="flex h-12 shrink-0 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-700">
                  +20
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder={t("onboarding.phone_placeholder")}
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  maxLength={11}
                  dir="ltr"
                />
              </div>
            </div>

            <Button
              size="lg"
              onClick={handleSendCode}
              disabled={phone.length < 10}
              className="mt-2"
            >
              {t("onboarding.send_otp")}
            </Button>
          </motion.div>
        )}

        {/* Step 2: OTP Verification */}
        {step === 2 && (
          <motion.div
            key="otp"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="flex w-full flex-col items-center gap-6"
          >
            <div className="text-center">
              <h2 className="text-lg font-bold text-slate-900">
                {t("onboarding.otp_label")}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {t("onboarding.otp_sent")} +20{phone}
              </p>
            </div>

            <div className="flex gap-2" dir="ltr">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => { otpRefs.current[index] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  className="h-14 w-11 rounded-xl border-2 border-slate-200 bg-white text-center text-xl font-bold text-slate-900 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
                />
              ))}
            </div>

            <Button
              size="lg"
              onClick={handleVerify}
              disabled={otp.join("").length < 6}
              className="mt-2"
            >
              {t("onboarding.verify")}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
