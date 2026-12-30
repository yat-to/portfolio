"use client";

import { workflowSteps, valuePropositions } from "@/data/portfolioData";
import { 
  GitBranch, 
  CheckCircle2,
  MessageCircle,
  Sliders,
  Eye,
  BookOpen
} from "lucide-react";

export default function Workflow() {
  const getValueIcon = (idx) => {
    switch (idx) {
      case 0:
        return <MessageCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case 1:
        return <Sliders className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 2:
        return <Eye className="w-5 h-5 text-sky-600 dark:text-sky-400" />;
      case 3:
        return <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
    }
  };

  return (
    <section
      id="alur-kerja"
      className="py-24 bg-white dark:bg-slate-950 relative border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Why Work With Me (Concrete Client Reasons) */}
        <div className="mb-24 rounded-3xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-8 sm:p-12 relative overflow-hidden">
          <div className="max-w-3xl mb-10">
            <span className="inline-block text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
              Keunggulan Kerja Sama
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
              Mengapa Memilih Bekerja Sama Dengan Saya?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Pendekatan kerja yang praktis, terbuka, dan mudah diikuti oleh pemilik usaha maupun tim operasional Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valuePropositions.map((val, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                      {getValueIcon(idx)}
                    </div>
                    <span className="text-[11px] font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-900/60 px-2.5 py-0.5 rounded-full">
                      {val.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/60 text-xs font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider mb-4">
            <GitBranch className="w-3.5 h-3.5" />
            <span>Alur Kerja</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Tahapan Pengerjaan yang Jelas dari Awal Sampai Siap Pakai
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Setiap langkah disepakati bersama terlebih dahulu agar hasil akhir sesuai harapan Anda.
          </p>
        </div>

        {/* 5-Step Workflow Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workflowSteps.map((step, idx) => (
            <div
              key={step.step}
              className={`rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-slate-700 p-6 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 ${
                idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div>
                {/* Step Number & Phase Pill */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 font-mono">
                    {step.step}
                  </span>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700/60">
                    {step.phase}
                  </span>
                </div>

                {/* Step Title & Description */}
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                  {step.description}
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 space-y-2">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Yang Anda Dapatkan:
                </p>
                {step.deliverables.map((item, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
