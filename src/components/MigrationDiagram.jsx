import React from "react";

export default function MigrationDiagram() {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-6 page-break print:bg-white">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            GPMS → HCP 아키텍처 전환 개념도
          </h4>
          <p className="text-[11px] text-slate-500">
            레거시 모놀리식(JSP/EJB)에서 클라우드 네이티브 기반(React/Spring Boot) 전환
          </p>
        </div>
        <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-semibold text-orange-700 ring-1 ring-inset ring-orange-600/20">
          2023.04 ~ 2026.09 (300본+ 이관)
        </span>
      </div>

      {/* 반응형 SVG 다이어그램 */}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 820 260"
          className="w-full h-auto min-w-[600px]"
          role="img"
          aria-label="SK하이닉스 GPMS에서 HCP로 전환한 아키텍처 다이어그램"
        >
          <defs>
            <marker
              id="arrow-orange"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#EA580C" />
            </marker>
            <marker
              id="arrow-slate"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8" />
            </marker>
          </defs>

          {/* ================= AS-IS 영역 ================= */}
          <rect
            x="10"
            y="12"
            width="310"
            height="236"
            rx="14"
            fill="#F1F5F9"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <rect x="28" y="26" width="66" height="22" rx="6" fill="#475569" />
          <text
            x="61"
            y="41"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
          >
            AS-IS
          </text>
          <text
            x="104"
            y="41"
            fill="#334155"
            fontSize="13"
            fontWeight="700"
          >
            HiQ1 GPMS (레거시)
          </text>

          {/* AS-IS Presentation */}
          <rect
            x="28"
            y="64"
            width="274"
            height="46"
            rx="8"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1"
          />
          <text
            x="42"
            y="84"
            fill="#64748B"
            fontSize="10"
            fontWeight="600"
          >
            VIEW / UI LAYER
          </text>
          <text
            x="42"
            y="101"
            fill="#0F172A"
            fontSize="12"
            fontWeight="700"
          >
            JSP · Alopex (jQuery)
          </text>

          {/* AS-IS Business */}
          <rect
            x="28"
            y="124"
            width="274"
            height="46"
            rx="8"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1"
          />
          <text
            x="42"
            y="144"
            fill="#64748B"
            fontSize="10"
            fontWeight="600"
          >
            BUSINESS / WAS
          </text>
          <text
            x="42"
            y="161"
            fill="#0F172A"
            fontSize="12"
            fontWeight="700"
          >
            Nexcore (EJB) · 모놀리식
          </text>

          {/* AS-IS Data */}
          <rect
            x="28"
            y="184"
            width="274"
            height="46"
            rx="8"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1"
          />
          <text
            x="42"
            y="204"
            fill="#64748B"
            fontSize="10"
            fontWeight="600"
          >
            DATABASE
          </text>
          <text
            x="42"
            y="221"
            fill="#0F172A"
            fontSize="12"
            fontWeight="700"
          >
            Oracle · 강결합 구조
          </text>

          {/* AS-IS 내부 연결선 */}
          <line
            x1="165"
            y1="110"
            x2="165"
            y2="122"
            stroke="#94A3B8"
            strokeWidth="1.5"
            markerEnd="url(#arrow-slate)"
          />
          <line
            x1="165"
            y1="170"
            x2="165"
            y2="182"
            stroke="#94A3B8"
            strokeWidth="1.5"
            markerEnd="url(#arrow-slate)"
          />

          {/* ================= 중앙 전환 화살표 ================= */}
          <g>
            <line
              x1="332"
              y1="130"
              x2="404"
              y2="130"
              stroke="#EA580C"
              strokeWidth="3"
              markerEnd="url(#arrow-orange)"
            />
            <rect
              x="332"
              y="84"
              width="76"
              height="36"
              rx="6"
              fill="#FFF7ED"
              stroke="#FDBA74"
              strokeWidth="1"
            />
            <text
              x="370"
              y="99"
              textAnchor="middle"
              fill="#C2410C"
              fontSize="10"
              fontWeight="700"
            >
              표준 구조 수립
            </text>
            <text
              x="370"
              y="113"
              textAnchor="middle"
              fill="#EA580C"
              fontSize="9.5"
              fontWeight="600"
            >
              이관 · 고도화
            </text>
            <text
              x="370"
              y="150"
              textAnchor="middle"
              fill="#475569"
              fontSize="10"
              fontWeight="600"
            >
              GPMS 독립화
            </text>
            <text
              x="370"
              y="163"
              textAnchor="middle"
              fill="#64748B"
              fontSize="9.5"
            >
              UX · 프로세스 개선
            </text>
          </g>

          {/* ================= TO-BE 영역 ================= */}
          <rect
            x="418"
            y="12"
            width="392"
            height="236"
            rx="14"
            fill="#FFF7ED"
            stroke="#FB923C"
            strokeWidth="1.5"
          />
          <rect x="436" y="26" width="66" height="22" rx="6" fill="#EA580C" />
          <text
            x="469"
            y="41"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
          >
            TO-BE
          </text>
          <text
            x="512"
            y="41"
            fill="#9A3412"
            fontSize="13"
            fontWeight="700"
          >
            HCP · Neo GPMS (최신 아키텍처)
          </text>

          {/* TO-BE Frontend */}
          <rect
            x="436"
            y="64"
            width="230"
            height="46"
            rx="8"
            fill="#FFFFFF"
            stroke="#FDBA74"
            strokeWidth="1.2"
          />
          <text
            x="450"
            y="84"
            fill="#C2410C"
            fontSize="10"
            fontWeight="600"
          >
            FRONTEND (SPA)
          </text>
          <text
            x="450"
            y="101"
            fill="#0F172A"
            fontSize="12"
            fontWeight="700"
          >
            React · 공통 컴포넌트 표준화
          </text>

          {/* TO-BE Backend */}
          <rect
            x="436"
            y="124"
            width="230"
            height="46"
            rx="8"
            fill="#FFFFFF"
            stroke="#FDBA74"
            strokeWidth="1.2"
          />
          <text
            x="450"
            y="144"
            fill="#C2410C"
            fontSize="10"
            fontWeight="600"
          >
            BACKEND (REST API)
          </text>
          <text
            x="450"
            y="161"
            fill="#0F172A"
            fontSize="12"
            fontWeight="700"
          >
            Spring Boot · 모듈 분리
          </text>

          {/* TO-BE Data */}
          <rect
            x="436"
            y="184"
            width="230"
            height="46"
            rx="8"
            fill="#FFFFFF"
            stroke="#FDBA74"
            strokeWidth="1.2"
          />
          <text
            x="450"
            y="204"
            fill="#C2410C"
            fontSize="10"
            fontWeight="600"
          >
            DATABASE
          </text>
          <text
            x="450"
            y="221"
            fill="#0F172A"
            fontSize="12"
            fontWeight="700"
          >
            Oracle · 데이터/규제 체계 정비
          </text>

          {/* TO-BE 확장 기능 (우측 사이드 박스) */}
          <rect
            x="682"
            y="64"
            width="110"
            height="166"
            rx="8"
            fill="#FFFFFF"
            stroke="#EA580C"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <text
            x="737"
            y="84"
            textAnchor="middle"
            fill="#EA580C"
            fontSize="10"
            fontWeight="700"
          >
            KEY FEATURES
          </text>
          <line
            x1="696"
            y1="92"
            x2="778"
            y2="92"
            stroke="#FED7AA"
            strokeWidth="1"
          />
          <text
            x="737"
            y="116"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="11"
            fontWeight="600"
          >
            AI OCR
          </text>
          <text
            x="737"
            y="130"
            textAnchor="middle"
            fill="#64748B"
            fontSize="9.5"
          >
            적용 설계
          </text>

          <text
            x="737"
            y="158"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="11"
            fontWeight="600"
          >
            RM 도입율
          </text>
          <text
            x="737"
            y="172"
            textAnchor="middle"
            fill="#64748B"
            fontSize="9.5"
          >
            산정 시스템
          </text>

          <text
            x="737"
            y="200"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="11"
            fontWeight="600"
          >
            분쟁광물
          </text>
          <text
            x="737"
            y="214"
            textAnchor="middle"
            fill="#64748B"
            fontSize="9.5"
          >
            규제 대응
          </text>

          {/* TO-BE 내부 연결선 */}
          <line
            x1="551"
            y1="110"
            x2="551"
            y2="122"
            stroke="#EA580C"
            strokeWidth="1.5"
            markerEnd="url(#arrow-orange)"
          />
          <line
            x1="551"
            y1="170"
            x2="551"
            y2="182"
            stroke="#EA580C"
            strokeWidth="1.5"
            markerEnd="url(#arrow-orange)"
          />
          <line
            x1="666"
            y1="147"
            x2="680"
            y2="147"
            stroke="#EA580C"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
        </svg>
      </div>
    </div>
  );
}