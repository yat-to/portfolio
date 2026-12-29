"use client";

import { services, personalInfo } from "@/data/portfolioData";
import { 
  Store, 
  QrCode, 
  Globe, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles
} from "lucide-react";

export default function Services() {
  const getServiceIcon = (id) => {
    switch (id) {
      case "pos-stok":
        return <Store className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      case "order-qris":
        return <QrCode className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />;
      case "web-operasional":
        return <Globe className="w-6 h-6 text-sky-600 dark:text-sky-400" />;
      case "integrasi-maintenance":
        return <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />;
      default:
        return <Store className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
    }
  };

  return (
    <section
      id="layanan"
      className="py-24 bg-slate-50 dark:bg-slate-950 relative border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800/60 text-xs font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Layanan Solusi Digital</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Layanan yang Membantu Usaha Anda Lebih Rapi & Menguntungkan
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            4 kategori layanan praktis untuk UMKM, toko ritel, restoran, hingga perusahaan swasta agar operasional berjalan lebih cepat, hemat waktu, dan minim kesalahan.
          </p>
        </div>

        {/* 4 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => {
            const waConsultUrl = `https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(
              `Halo Mas Hidayat, saya tertarik dengan layanan *${service.title}*. Bisakah saya berkonsultasi untuk usaha saya?`
            )}`;

            return (
              <div
                key={service.id}
                className="group relative rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-slate-700/80 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-xl dark:hover:shadow-indigo-950/30 hover:-translate-y-1"
              >
                <div>
                  {/* Top Bar: Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 flex items-center justify-center group-hover:scale-105 transition-transform">
                      {getServiceIcon(service.id)}
                    </div>
                    <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400/90 mb-3">
                    {service.tagline}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="space-y-2.5 mb-6 pt-4 border-t border-slate-200 dark:border-slate-800/80">
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer: CTA */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 mt-2">
                  <a
                    href={waConsultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 group-hover:translate-x-1 transition-all"
                  >
                    <span>Konsultasikan Kebutuhan Ini</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
