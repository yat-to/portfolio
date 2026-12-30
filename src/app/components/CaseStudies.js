"use client";

import { useState } from "react";
import Image from "next/image";
import { caseStudies } from "@/data/portfolioData";
import ProjectDetailModal from "./ProjectDetailModal";
import { 
  FolderKanban, 
  Eye,
  LayoutDashboard,
  CheckCircle2
} from "lucide-react";

export default function CaseStudies() {
  const [activeModalProject, setActiveModalProject] = useState(null);

  // Tampilkan 3 project utama
  const featuredProjects = caseStudies.slice(0, 3);

  return (
    <section
      id="project"
      className="py-24 bg-white dark:bg-slate-950 relative border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800/60 text-xs font-semibold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider mb-4">
            <FolderKanban className="w-3.5 h-3.5" />
            <span>Portofolio Project</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Project yang Pernah Dibuat
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Beberapa sistem dan aplikasi web yang telah saya bangun dan kembangkan untuk membantu kebutuhan bisnis maupun organisasi.
          </p>
        </div>

        {/* 3 Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-slate-700 p-6 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 group"
            >
              <div>
                {/* Card Thumbnail */}
                {project.image ? (
                  <div className="relative w-full h-44 rounded-xl overflow-hidden mb-5 border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
                    <Image
                      src={project.image}
                      alt={`Preview ${project.title}`}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                  </div>
                ) : (
                  <div className="relative w-full h-44 rounded-xl overflow-hidden mb-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/70 p-4 flex flex-col justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700 inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700 inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700 inline-block"></span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-xs">
                      <LayoutDashboard className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span className="font-mono text-slate-700 dark:text-slate-300 font-medium text-xs truncate">
                        {project.client}
                      </span>
                    </div>
                  </div>
                )}

                {/* Judul Project */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                {/* Deskripsi Project */}
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                  {project.summary}
                </p>

                {/* Fitur yang Digunakan */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 mb-6">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2.5">
                    Fitur Utama:
                  </p>
                  <ul className="space-y-2">
                    {project.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer: Tombol Lihat Detail Proyek */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 mt-auto">
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors shadow-sm"
                >
                  <Eye className="w-4 h-4" />
                  <span>Lihat Detail Proyek</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal Component */}
      <ProjectDetailModal
        project={activeModalProject}
        isOpen={!!activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
