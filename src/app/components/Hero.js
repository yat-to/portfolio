"use client";

import Image from "next/image";
import { personalInfo } from "@/data/portfolioData";
import { MessageSquare, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Hero() {
  const waUrl = `https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(
    "Halo Mas Hidayat, saya ingin berkonsultasi mengenai pembuatan sistem/aplikasi untuk membantu operasional bisnis saya."
  )}`;

  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300"
    >
      {/* Subtle Ambient Glow Background */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 dark:bg-indigo-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-500/10 dark:bg-purple-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Benefit-Driven Headline, Business Copy, CTA, and Stats Strip */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Benefit-Driven Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-5">
              Halo, Saya Muhammad Hidayat Darmawan.
            </h1>

            {/* Business-Language Description */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mb-6">
              Saya seorang pengembang perangkat lunak yang berfokus pada pengembangan aplikasi web, sistem informasi, dan solusi digital. Saya senang mengeksplorasi teknologi, membangun produk digital, serta mengembangkan sistem yang fungsional, efisien, dan mudah digunakan.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 text-base"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>Konsultasi Gratis via WhatsApp</span>
              </a>

              <a
                href="#project"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white transition-all text-base"
              >
                <span>Lihat Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* 3-Column Stats Strip */}
            <div className="w-full max-w-xl rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/90 p-4 sm:p-5 shadow-sm dark:shadow-xl backdrop-blur-sm">
              <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-slate-800 text-center">
                {personalInfo.stats.map((stat, idx) => (
                  <div key={idx} className="px-3 sm:px-4">
                    <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-1">
                      {stat.value}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Clean Large Portrait in Rounded Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md">
              
              {/* Soft Ambient Glow behind the card */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-500/20 to-blue-500/20 rounded-[2.5rem] blur-2xl opacity-50 pointer-events-none" />

              {/* Main Rounded Portrait Card */}
              <div className="relative rounded-[2.2rem] overflow-hidden bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800/80 p-3 sm:p-4 shadow-xl dark:shadow-2xl">
                <div className="relative aspect-[4/5] w-full rounded-[1.8rem] overflow-hidden bg-slate-200 dark:bg-slate-950 flex items-center justify-center">
                  <Image
                    src="/images/profil.jpeg"
                    alt="Muhammad Hidayat Darmawan"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 450px"
                    className="object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle bottom gradient shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                  {/* Minimal Floating Role Pill */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-900/85 backdrop-blur-md border border-slate-700/80 text-left">
                    <p className="text-xs font-bold text-white tracking-wide">
                      Muhammad Hidayat Darmawan
                    </p>
                    <p className="text-[11px] text-blue-400 font-medium">
                      Full-Stack Developer & Software Engineer
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
