import { workExperience } from "@/config/data";

const wipro = workExperience[3];

/** Raised and sunken bevels of a late-90s desktop UI. */
const raised = "border-2 [border-color:#FFFFFF_#808080_#808080_#FFFFFF]";
const sunken = "border-2 [border-color:#808080_#FFFFFF_#FFFFFF_#808080]";

export function SqlClient() {
  return (
    <div className="flex min-h-dvh items-start justify-center bg-[#008080] px-4 py-8 text-[13px] text-black sm:px-8 sm:py-12"
      style={{ fontFamily: "Tahoma, Verdana, 'Segoe UI', sans-serif" }}
    >
      <div className={`w-full max-w-[1100px] bg-[#C0C0C0] shadow-[1px_1px_0_#000] ${raised}`}>
        <div className="flex items-center justify-between bg-gradient-to-r from-[#000080] to-[#1084D0] px-1.5 py-1 font-bold text-white">
          <span className="truncate">
            SQL Query Analyzer — KT-WIPRO\SQL2019 — career.sql
          </span>
          <span className="flex gap-0.5" aria-hidden="true">
            <span className={`h-3.5 w-4 bg-[#C0C0C0] text-center text-[10px] leading-3 text-black ${raised}`}>_</span>
            <span className={`h-3.5 w-4 bg-[#C0C0C0] text-center text-[10px] leading-3 text-black ${raised}`}>x</span>
          </span>
        </div>
        <div className="flex gap-4 border-b border-[#808080] px-2 py-1">
          {["File", "Edit", "Query", "Tools", "Window", "Help"].map((m) => (
            <span key={m}>
              <u>{m[0]}</u>
              {m.slice(1)}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 p-1.5">
          <div className={`flex-[1_1_220px] sm:min-h-[380px] bg-white p-2 leading-[1.8] ${sunken}`}>
            <div className="font-bold">Object Browser</div>
            <div>[–] KT-WIPRO\SQL2019</div>
            <div className="pl-4">[–] Databases</div>
            <div className="pl-8">[–] kartikey</div>
            <div className="pl-12">[+] dbo.experience</div>
            <div className="pl-12">[+] dbo.backups</div>
            <div className="pl-12">[+] dbo.tuning</div>
            <div className="pl-8">[+] msdb</div>
            <div className="pl-4">[+] SQL Server Agent</div>
            <div className="mt-4 border border-black bg-[#FFFFE1] p-2 text-xs leading-normal">
              Tip: pick a newer layer in the Dockerfile to roll forward through 6.5 years of
              tooling.
            </div>
          </div>

          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-1.5">
            <pre
              style={{ fontFamily: "'Courier New', monospace" }}
              className={`overflow-x-auto bg-white p-3 text-[15px] leading-relaxed whitespace-pre-wrap ${sunken}`}>
              <span className="text-[#008000]">-- {wipro.period.split("–")[0].trim()}. First on-call rotation.</span>
              {"\n"}
              <span className="text-[#0000FF]">SELECT</span> role, company, focus{"\n"}
              <span className="text-[#0000FF]">FROM</span>   dbo.experience{"\n"}
              <span className="text-[#0000FF]">WHERE</span>  engineer = <span className="text-[#FF0000]">&apos;Kartikey Tripathi&apos;</span>{"\n"}
              {"  "}<span className="text-[#0000FF]">AND</span>  company = <span className="text-[#FF0000]">&apos;Wipro&apos;</span>;
            </pre>

            <div className={`overflow-x-auto bg-white ${sunken}`}>
              <table className="w-full border-separate border-spacing-0 text-[13px]">
                <thead>
                  <tr>
                    {["", "role", "company", "focus"].map((h, i) => (
                      <th
                        key={h || i}
                        scope="col"
                        className={`border-r border-b border-[#C0C0C0] bg-[#C0C0C0] px-2 py-0.5 text-left font-normal ${
                          i === 1 || i === 2 ? "hidden sm:table-cell" : ""
                        }`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {wipro.bulletPoints.map((b, i) => (
                    <tr key={b}>
                      <td className="border-r border-b border-[#C0C0C0] bg-[#C0C0C0] px-2 py-0.5">{i + 1}</td>
                      <th scope="row" className="hidden border-r border-b border-[#C0C0C0] px-2 py-0.5 text-left font-normal whitespace-nowrap sm:table-cell">
                        {wipro.position}
                      </th>
                      <td className="hidden border-r border-b border-[#C0C0C0] px-2 py-0.5 sm:table-cell">Wipro</td>
                      <td className="border-b border-[#C0C0C0] px-2 py-0.5">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={`flex justify-between px-2 py-0.5 text-xs ${sunken}`}>
              <span>Query batch completed.</span>
              <span>
                KT-WIPRO · {wipro.bulletPoints.length} rows · {wipro.period}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
