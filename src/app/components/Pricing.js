"use client";

import { pricingPackages, personalInfo } from "@/data/portfolioData";
import { CheckCircle2, MessageSquare, Sparkles, Tag } from "lucide-react";

export default function Pricing() {
  return (
    <section
      id="harga"
      className="py-24 bg-slate-50 dark:bg-slate-950 relative border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800/60 text-xs font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-wider mb-4">
            <Tag className="w-3.5 h-3.5" />
            <span>Harga & Paket Layanan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Investasi Transparan Sesuai Skala Usaha Anda
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Pilih paket yang paling sesuai dengan tahap perkembangan bisnis Anda saat ini. Biaya dapat didiskusikan secara fleksibel sesuai fitur yang benar-benar Anda butuhkan.
          </p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {pricingPackages.map((pkg) => {
            const waPackageUrl = `https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(
              `Halo Mas Hidayat, saya tertarik dengan *${pkg.name}* (${pkg.price}). Bisakah kita diskusikan detail fitur dan estimasi untuk usaha saya?`
            )}`;

            return (
              <div
                key={pkg.id}
                className={`relative rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  pkg.popular
                    ? "bg-white dark:bg-slate-900 border-2 border-blue-600 dark:border-blue-500 shadow-2xl shadow-blue-600/10 dark:shadow-blue-950/50"
                    : "bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-xl"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md">
                      <Sparkles className="w-3 h-3" />
                      Paling Banyak Dipilih
                    </span>
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                    {pkg.name}
                  </h3>
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-5">
                    {pkg.tagline}
                  </p>

                  {/* Price */}
                  <div className="mb-5 pb-5 border-b border-slate-200 dark:border-slate-800">
                    <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                      {pkg.price}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                      {pkg.period}
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href={waPackageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    pkg.popular
                      ? "text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/25"
                      : "text-slate-800 dark:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{pkg.ctaText}</span>
                </a>
              </div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <p className="text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-10 max-w-2xl mx-auto">
          * Belum yakin paket mana yang cocok? Konsultasikan dulu kebutuhan Anda secara gratis via WhatsApp untuk mendapatkan estimasi biaya yang paling efisien.
        </p>
      </div>
    </section>
  );
}
