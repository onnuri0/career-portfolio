import React from "react";
  import { resumeData } from "./data/resume";
  import MigrationDiagram from "./components/MigrationDiagram";
  
  export default function App() {
    const {
      profile,
      metrics,
      competencies,
      careerHistory,
      education,
      certifications,
      enterpriseProjects,
      recoveryProjects,
      earlyCareer,
    } = resumeData;
  
    const handlePrint = () => {
      window.print();
    };
  
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 py-8 px-4 sm:px-6 lg:px-8 print:bg-white print:py-0 print:px-0">
        <main className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden print:shadow-none print:border-none print:rounded-none">
          <div className="h-1.5 bg-gradient-to-r from-orange-600 to-amber-500" />
  
          <div className="p-6 sm:p-10 space-y-10 print:p-8 print:space-y-8">
            <header className="space-y-5 border-b border-slate-200 pb-8">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                      {profile.name}
                    </h1>
                    <span className="inline-flex items-center rounded-full bg-orange-50 px-3 py-0.5 text-xs font-semibold text-orange-700 ring-1 ring-inset ring-orange-600/20">
                      SK(주) AX DT 전문가 지원
                    </span>
                  </div>
                  <p className="mt-1.5 text-lg font-medium text-slate-700">
                    {profile.title}
                  </p>
                </div>
  
                <button
                  onClick={handlePrint}
                  className="no-print inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors cursor-pointer self-start"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                    />
                  </svg>
                  PDF 저장 / 인쇄
                </button>
              </div>
  
              <p className="text-slate-600 leading-relaxed text-[15px]">
                {profile.summary}
              </p>
  
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
                <span>{profile.phone}</span>
                <span className="text-slate-300">|</span>
                <span>{profile.email}</span>
                <span className="text-slate-300">|</span>
                <span>{profile.location}</span>
                <span className="text-slate-300">|</span>
                <span>{profile.extra}</span>
                <span className="text-slate-300">|</span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-orange-600 hover:underline font-medium"
                >
                  GitHub: {profile.githubLabel}
                </a>
              </div>
  
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-center print:bg-white"
                  >
                    <div className="text-2xl font-bold text-orange-600">
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-800">
                      {m.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      {m.desc}
                    </div>
                  </div>
                ))}
              </div>
            </header>
  
            <section className="space-y-4 page-break">
              <SectionTitle title="Core Competencies" subtitle="핵심 역량 및 기술 스택" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {competencies.map((comp) => (
                  <div
                    key={comp.title}
                    className="rounded-xl border border-slate-200 p-5 bg-slate-50/50 print:bg-white"
                  >
                    <h3 className="font-semibold text-slate-900 text-sm">
                      {comp.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                      {comp.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {comp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
  
            <section className="space-y-4 page-break">
              <SectionTitle title="Career History" subtitle="소속 경력 요약 (총 18년 4개월)" />
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-3 px-4">회사명</th>
                      <th className="py-3 px-4">근무 기간</th>
                      <th className="py-3 px-4">직위</th>
                      <th className="py-3 px-4">담당 업무</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {careerHistory.map((item) => (
                      <tr key={item.company} className="hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-semibold text-slate-900">
                          {item.company}
                        </td>
                        <td className="py-3 px-4 text-slate-600 text-xs sm:text-sm">
                          {item.period}
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-semibold text-orange-700">
                            {item.rank}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-600 text-xs sm:text-sm">
                          {item.role}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
  
            <section className="space-y-5">
              <SectionTitle
                title="Key Enterprise Projects"
                subtitle="주요 엔터프라이즈 및 SK하이닉스 수행 경력"
              />
              <MigrationDiagram />
              <div className="space-y-4">
                {enterpriseProjects.map((proj) => (
                  <article
                    key={proj.title}
                    className="rounded-xl border border-slate-200 p-5 sm:p-6 page-break"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-900">
                        {proj.title}
                      </h3>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs text-slate-500 font-medium">
                          {proj.period}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                          {proj.role}
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 text-sm font-medium text-slate-700">
                      {proj.summary}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm text-slate-600 list-disc list-inside">
                      {proj.highlights.map((item, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-orange-50 px-2 py-0.5 text-[11px] font-medium text-orange-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
  
            <section className="space-y-4 page-break">
              <SectionTitle
                title="Project Recovery"
                subtitle="위기 프로젝트 긴급 투입 및 정상화 사례"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {recoveryProjects.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <h3 className="font-bold text-slate-900 text-sm">
                      {item.name}
                    </h3>
                    <div className="mt-1 text-[11px] font-semibold text-orange-600">
                      {item.role}
                    </div>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
  
            <section className="space-y-4 page-break">
              <SectionTitle
                title="Other Experience"
                subtitle="공공기관 및 기타 프로젝트 경력"
              />
              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                {earlyCareer.map((item) => (
                  <div
                    key={item.org}
                    className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6"
                  >
                    <div className="sm:w-56 shrink-0">
                      <div className="font-semibold text-sm text-slate-900">
                        {item.org}
                      </div>
                      <div className="text-xs text-slate-500">{item.role}</div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
  
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 page-break">
              <div className="rounded-xl border border-slate-200 p-5 space-y-3">
                <SectionTitle title="Education" subtitle="학력" />
                <ul className="space-y-2 text-sm">
                  {education.map((edu) => (
                    <li key={edu.school} className="flex flex-col sm:flex-row sm:justify-between gap-0.5">
                      <span className="font-semibold text-slate-900">{edu.school}</span>
                      <span className="text-xs text-slate-500">{edu.period}</span>
                    </li>
                  ))}
                </ul>
              </div>
  
              <div className="rounded-xl border border-slate-200 p-5 space-y-3">
                <SectionTitle title="Certifications" subtitle="자격증" />
                <ul className="space-y-2 text-sm">
                  {certifications.map((cert) => (
                    <li key={cert.name} className="flex flex-col sm:flex-row sm:justify-between gap-0.5">
                      <span className="font-semibold text-slate-900">{cert.name}</span>
                      <span className="text-xs text-slate-500">{cert.date}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
  
            <footer className="pt-6 border-t border-slate-200 text-center text-xs text-slate-500">
              18년여간 현장에서 검증된 리딩 역량과 최신 DT 기술력으로 SK(주) AX의 성공적인 프로젝트를 이끌겠습니다.
            </footer>
          </div>
        </main>
      </div>
    );
  }
  
  function SectionTitle({ title, subtitle }) {
    return (
      <div className="flex items-baseline gap-2.5 border-b border-slate-200 pb-2">
        <h2 className="text-lg font-bold tracking-tight text-slate-900">
          {title}
        </h2>
        <span className="text-xs text-slate-500">{subtitle}</span>
      </div>
    );
  }