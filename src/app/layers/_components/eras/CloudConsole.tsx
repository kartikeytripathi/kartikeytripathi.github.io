import { certifications, workExperience } from "@/config/data";

const db = workExperience[1];

const ENGINES = [
  { engine: "MySQL · PostgreSQL", incident: "Replication failures" },
  { engine: "Aurora", incident: "Performance degradation" },
  { engine: "Oracle · SQL Server", incident: "Connectivity issues" },
  { engine: "DMS", incident: "On-prem → managed migrations" },
];

const certs2024 = certifications.filter((c) => c.issued.includes("2024"));

export function CloudConsole() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#F2F3F3] font-[family-name:var(--font-source-sans)] text-[#16191F]">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#161E2D] px-6 py-2.5 text-white">
        <div className="flex items-center gap-4">
          <span className="text-[17px] font-bold">cloud console</span>
          <span className="hidden min-w-60 rounded bg-[#2A3447] px-3.5 py-1.5 text-sm text-[#B6C0D0] sm:block">
            Search services
          </span>
        </div>
        <span className="text-sm text-[#B6C0D0]">{db.location.split(",")[0]} · {db.position}</span>
      </div>

      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-5 p-6 sm:p-8">
        <div className="text-sm text-[#0972D3]">
          Databases › <span className="text-[#5F6B7A]">Engineer: kartikey ({db.period})</span>
        </div>
        <h2 className="text-3xl font-bold">Managed databases supported</h2>

        <div className="overflow-x-auto rounded-lg bg-white shadow-[0_1px_2px_rgba(0,0,0,.15)]">
          <table className="w-full border-separate border-spacing-0 text-[15px]">
            <thead>
              <tr>
                <th scope="col" className="w-[30%] border-b border-[#E9EBED] px-5 py-3 text-left font-bold">Engine</th>
                <th scope="col" className="w-[20%] border-b border-[#E9EBED] px-5 py-3 text-left font-bold">Status</th>
                <th scope="col" className="w-[50%] border-b border-[#E9EBED] px-5 py-3 text-left font-bold">Typical incident</th>
              </tr>
            </thead>
            <tbody>
              {ENGINES.map((e, i) => {
                const line = i < ENGINES.length - 1 ? "border-b border-[#E9EBED]" : "";
                return (
                  <tr key={e.engine}>
                    <th scope="row" className={`px-5 py-3 text-left font-semibold text-[#0972D3] ${line}`}>{e.engine}</th>
                    <td className={`px-5 py-3 font-semibold text-[#037F0C] ${line}`}>● Supported</td>
                    <td className={`px-5 py-3 ${line}`}>{e.incident}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap gap-5">
          <div className="flex flex-[1_1_340px] flex-col gap-2 rounded-lg bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,.15)]">
            <div className="text-[13px] font-bold tracking-[0.06em] text-[#5F6B7A]">PUBLISHED</div>
            <div className="text-lg font-bold">Knowledge Center article + video</div>
            <div>Securely connecting to private RDS instances through EC2 Instance Connect Endpoint.</div>
          </div>
          <div className="flex flex-[1_1_340px] flex-col gap-2 rounded-lg bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,.15)]">
            <div className="text-[13px] font-bold tracking-[0.06em] text-[#5F6B7A]">CERTIFIED IN 2024</div>
            <div className="text-lg font-bold">
              {certs2024.map((c) => c.title.replace("AWS Certified ", "")).join(" · ")}
            </div>
            <div>{db.bulletPoints[3]}</div>
          </div>
        </div>

        <div className="rounded-lg bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,.15)]">
          <div className="mb-2 text-[13px] font-bold tracking-[0.06em] text-[#5F6B7A]">RECENT EVENTS</div>
          <ul className="flex flex-col gap-1.5">
            {db.bulletPoints.map((b) => (
              <li key={b} className="flex gap-2">
                <span className="text-[#037F0C]" aria-hidden="true">●</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
