import { techStack, workExperience } from "@/config/data";

const iqvia = workExperience[2];
const STAGES = ["EXTRACT", "TRANSFORM", "GOVERN", "COLLABORATE", "TUNE"];
const DATABASES = techStack
  .filter((t) => t.type === "Databases")
  .map((t) => t.name.toUpperCase().replace(/\s+/g, "_"));

export function Worksheet() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#F4F7FA] font-[family-name:var(--font-lato)] text-[#1B2533]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE3EA] bg-white px-6 py-3">
        <div className="flex items-center gap-3">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A8FD6" strokeWidth="2" aria-hidden="true">
            <path d="M12 2v20M3 7l18 10M21 7L3 17" />
          </svg>
          <span className="font-black">Worksheets</span>
          <span className="text-[#7A8899]">›</span>
          <span>iqvia_pipelines.sql</span>
        </div>
        <span className="rounded-full bg-[#1A8FD6] px-4 py-2 text-sm font-bold text-white">Run ▸</span>
      </div>

      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-wrap gap-6 p-6 sm:p-8">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
          <pre className="overflow-x-auto rounded-xl border border-[#DCE3EA] bg-white p-5 font-[family-name:var(--font-plex-mono)] text-sm leading-7 whitespace-pre-wrap">
            <span className="text-[#9AA6B4]">1  </span><span className="text-[#1A8FD6]">CREATE OR REPLACE PIPELINE</span> kartikey.iqvia{"\n"}
            <span className="text-[#9AA6B4]">2  </span>  <span className="text-[#1A8FD6]">ROLE</span>   = <span className="text-[#C2410C]">&apos;{iqvia.position}&apos;</span>{"\n"}
            <span className="text-[#9AA6B4]">3  </span>  <span className="text-[#1A8FD6]">WINDOW</span> = <span className="text-[#C2410C]">&apos;{iqvia.period}&apos;</span>{"\n"}
            <span className="text-[#9AA6B4]">4  </span>  <span className="text-[#1A8FD6]">DOMAIN</span> = <span className="text-[#C2410C]">&apos;healthcare &amp; life sciences&apos;</span>;
          </pre>

          <div className="flex flex-col gap-4 rounded-xl border border-[#DCE3EA] bg-white p-6">
            <div className="flex justify-between">
              <span className="text-[15px] font-black">Query profile</span>
              <span className="text-sm text-[#5B6B7E]">{iqvia.bulletPoints.length} operators</span>
            </div>
            <ol className="flex flex-col gap-3">
              {iqvia.bulletPoints.map((b, i) => (
                <li key={b} className="flex items-stretch gap-3">
                  <span className="flex w-6 shrink-0 flex-col items-center" aria-hidden="true">
                    <span className="h-3 w-3 rounded-full border-2 border-[#1A8FD6] bg-white" />
                    {i < iqvia.bulletPoints.length - 1 && <span className="w-0.5 flex-1 bg-[#B9D9EF]" />}
                  </span>
                  <div className="flex-1 rounded-lg border-2 border-[#1A8FD6]/70 px-4 py-3">
                    <div className="text-[11px] font-bold tracking-[0.08em] text-[#1A8FD6]">{STAGES[i] ?? "STEP"}</div>
                    <div className="mt-0.5 text-[15px]">{b}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="flex flex-[1_1_260px] flex-col gap-3">
          <div className="text-[13px] font-black tracking-[0.08em] text-[#5B6B7E]">DATABASES</div>
          <div className="rounded-xl border border-[#DCE3EA] bg-white px-4 py-3 text-[15px] leading-8">
            {DATABASES.map((d, i) => (
              <div key={d} className={i === 0 ? "" : "pl-4 text-[#3D4B5C]"}>
                {i === 0 ? "▾ " : ""}
                {d}
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-[#1B2533] p-5 text-[15px] leading-relaxed text-white">
            {iqvia.shortDesc}
          </div>
        </div>
      </div>
    </div>
  );
}
