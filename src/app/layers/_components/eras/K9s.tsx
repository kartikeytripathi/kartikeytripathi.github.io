import type { ReactNode } from "react";
import { certifications, projects, socialLinks, techStack, workExperience } from "@/config/data";
import { BLOG_URL, blogPosts } from "@/config/blog";
import { TOPMATE_URL, type K9sView } from "../data";

const role = workExperience[0];
const posts = blogPosts;

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/aws certified /, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const postUrl = (p: (typeof blogPosts)[number]) => p.externalUrl ?? `${BLOG_URL}/${p.slug}`;

const TITLES: Record<K9sView, string> = {
  secrets: "Secrets",
  pods: "Pods",
  deploy: "Deployments",
  svc: "Services",
};

/* ── tiny table primitives ─────────────────────────────── */

function Grid({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-separate border-spacing-0 text-[13.5px]">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="py-1 pr-6 text-left font-normal whitespace-nowrap text-[#E6EDF3]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

const cell = "py-1 pr-6 whitespace-nowrap";

/* ── views ─────────────────────────────────────────────── */

function PodsView() {
  const rows = [
    { name: "eks-ecs-ecr-support", ready: "1/1", status: "Running", note: "enterprise production workloads", tone: "sel" },
    { name: "kubeforge", ready: "1/1", status: "Running", note: "38 labs · 4 phases · auto-verified", tone: "ok" },
    { name: "blog", ready: `${posts.length}/${posts.length}`, status: "Running", note: "Kubernetes and EKS deep dives", tone: "ok" },
    { name: "quizlens", ready: "1/1", status: "Running", note: "Alt+Q exam breakdowns", tone: "ok" },
    { name: "topmate-1on1", ready: "0/1", status: "Pending", note: "waiting for you to schedule it", tone: "warn" },
  ];
  const stack = techStack.filter((t) => t.type === "Cloud & Containers" || t.type === "DevOps & IaC").map((t) => t.name);
  return (
    <>
      <Grid head={["NAME↑", "READY", "STATUS", "NOTE"]}>
        {rows.map((r) => {
          const sel = r.tone === "sel";
          const color = sel ? "text-[#05070A]" : r.tone === "warn" ? "text-[#E3B341]" : "text-[#7EE787]";
          const bg = sel ? "bg-[#39C5CF]" : "";
          return (
            <tr key={r.name}>
              <th scope="row" className={`${cell} text-left font-normal ${color} ${bg}`}>{r.name}</th>
              <td className={`${cell} ${color} ${bg}`}>{r.ready}</td>
              <td className={`${cell} ${color} ${bg}`}>{r.status}</td>
              <td className={`${cell} ${sel ? "text-[#05070A]" : "text-[#C9D1D9]"} ${bg}`}>{r.note}</td>
            </tr>
          );
        })}
      </Grid>
      <pre className="mt-5 border-t border-dashed border-[#30363D] pt-4 leading-7 whitespace-pre-wrap">
        <span className="text-[#8B949E]">$ kubectl describe engineer kartikey</span>
        {"\n"}
        <span className="text-[#F0883E]">Role:</span>      {role.position} · {role.company}{"\n"}
        <span className="text-[#F0883E]">Since:</span>     {role.period}{"\n"}
        <span className="text-[#F0883E]">Stack:</span>     {stack.join(" ")}{"\n"}
        <span className="text-[#F0883E]">Events:</span>{"\n"}
        {role.bulletPoints.map((b) => (
          <span key={b}>
            {"  "}<span className="text-[#7EE787]">Normal</span>  {b}{"\n"}
          </span>
        ))}
      </pre>
    </>
  );
}

function SecretsView() {
  return (
    <>
      <Grid head={["NAME↑", "TYPE", "ISSUER", "ISSUED", "EXPIRES"]}>
        {certifications.map((c, i) => {
          const color = i === 0 ? "text-[#05070A]" : "text-[#C9D1D9]";
          const bg = i === 0 ? "bg-[#39C5CF]" : "";
          const body = (
            <>
              <th scope="row" className={`${cell} text-left font-normal ${i === 0 ? color : "text-[#7EE787]"} ${bg}`}>{slug(c.title)}</th>
              <td className={`${cell} ${color} ${bg}`}>kubernetes.io/tls</td>
              <td className={`${cell} ${color} ${bg}`}>{c.issuer.includes("BeSA") ? "BeSA" : "AWS"}</td>
              <td className={`${cell} ${color} ${bg}`}>{c.issued}</td>
              <td className={`${cell} ${color} ${bg}`}>{c.expires || "—"}</td>
            </>
          );
          return <tr key={c.title}>{body}</tr>;
        })}
      </Grid>
      <pre className="mt-5 border-t border-dashed border-[#30363D] pt-4 leading-7 whitespace-pre-wrap">
        <span className="text-[#8B949E]">$ kubectl get secret {slug(certifications[0].title)} -o jsonpath=&apos;{"{.data.tls\\.crt}"}&apos; | base64 -d | openssl x509 -noout -subject</span>
        {"\n"}subject=CN = Kartikey Tripathi, O = {certifications[0].title}
        {certifications[0].url && (
          <>
            {"\n"}
            <a href={certifications[0].url} target="_blank" rel="noopener noreferrer" className="text-[#58A6FF] underline">
              verify credential ↗
            </a>
          </>
        )}
      </pre>
    </>
  );
}

function DeployView() {
  const deps = [
    ...projects.map((p) => ({ name: slug(p.title), desc: p.description.split(". ")[0], url: p.liveUrl })),
    { name: "blog", desc: `${posts.length} posts on Kubernetes and EKS internals`, url: BLOG_URL },
    { name: "aws-diagrams", desc: "AWS reference architectures", url: socialLinks.find((s) => s.title === "Diagrams")?.url ?? "#" },
  ];
  return (
    <>
      <Grid head={["NAME↑", "READY", "UP-TO-DATE", "DESCRIPTION"]}>
        {deps.map((d) => (
          <tr key={d.name}>
            <th scope="row" className={`${cell} text-left font-normal`}>
              <a href={d.url} target="_blank" rel="noopener noreferrer" className="text-[#7EE787] underline-offset-4 hover:underline">
                {d.name} ↗
              </a>
            </th>
            <td className={`${cell} text-[#7EE787]`}>1/1</td>
            <td className={`${cell}`}>1</td>
            <td className="py-1 pr-6 text-[#C9D1D9]">{d.desc}</td>
          </tr>
        ))}
      </Grid>
      <div className="mt-5 border-t border-dashed border-[#30363D] pt-4 leading-7">
        <div className="text-[#8B949E]">$ kubectl logs deploy/blog --tail={Math.min(5, posts.length)}</div>
        {posts.slice(0, 5).map((p) => (
          <div key={p.slug} className="flex gap-3">
            <span className="shrink-0 text-[#8B949E]">{p.date}</span>
            <span className="shrink-0 text-[#7EE787]">INFO</span>
            <a href={postUrl(p)} target="_blank" rel="noopener noreferrer" className="min-w-0 hover:text-white hover:underline">
              {p.title}
            </a>
          </div>
        ))}
      </div>
    </>
  );
}

function SvcView() {
  const svcs = [
    { name: "topmate-1on1", type: "LoadBalancer", addr: TOPMATE_URL },
    ...socialLinks.map((s) => ({ name: s.title.toLowerCase(), type: "ExternalName", addr: s.url })),
    { name: "blog", type: "ExternalName", addr: BLOG_URL },
  ];
  return (
    <>
      <Grid head={["NAME↑", "TYPE", "EXTERNAL-ADDRESS", "PORT(S)"]}>
        {svcs.map((s, i) => (
          <tr key={s.name}>
            <th scope="row" className={`${cell} text-left font-normal ${i === 0 ? "bg-[#39C5CF] text-[#05070A]" : "text-[#7EE787]"}`}>{s.name}</th>
            <td className={`${cell} ${i === 0 ? "bg-[#39C5CF] text-[#05070A]" : ""}`}>{s.type}</td>
            <td className={`${cell} ${i === 0 ? "bg-[#39C5CF]" : ""}`}>
              <a
                href={s.addr}
                target="_blank"
                rel="noopener noreferrer"
                className={i === 0 ? "text-[#05070A] underline" : "text-[#58A6FF] underline-offset-4 hover:underline"}
              >
                {s.addr.replace(/^https?:\/\//, "")}
              </a>
            </td>
            <td className={`${cell} ${i === 0 ? "bg-[#39C5CF] text-[#05070A]" : ""}`}>443/TCP</td>
          </tr>
        ))}
      </Grid>
      <div className="mt-6 flex flex-col gap-4 border-t border-dashed border-[#30363D] pt-5">
        <div className="text-[#8B949E]">$ kubectl port-forward svc/topmate-1on1 443:443</div>
        <div className="text-2xl text-white sm:text-3xl">Forwarding from you → kartikey</div>
        <a
          href={TOPMATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start bg-[#F0883E] px-5 py-3 font-semibold text-[#05070A] hover:bg-[#FFA766]"
        >
          Book a 1:1 on Topmate ↗
        </a>
      </div>
    </>
  );
}

/* ── shell ─────────────────────────────────────────────── */

export function K9s({ view }: { view: K9sView }) {
  const count = { secrets: certifications.length, pods: 5, deploy: projects.length + 2, svc: socialLinks.length + 2 }[view];
  return (
    <div className="flex min-h-dvh flex-col gap-3.5 bg-[#05070A] p-5 font-[family-name:var(--font-mono)] text-sm text-[#C9D1D9] sm:p-6">
      <div className="flex flex-wrap justify-between gap-6 leading-7">
        <div>
          <div><span className="text-[#F0883E]">Context:</span> prod-hyd</div>
          <div><span className="text-[#F0883E]">Cluster:</span> kartikey</div>
          <div><span className="text-[#F0883E]">Role:</span>    {role.position}</div>
          <div><span className="text-[#F0883E]">Since:</span>   {role.period.split("–")[0].trim()}</div>
        </div>
        <div className="grid grid-cols-2 gap-x-7 text-[#58A6FF]">
          <span>&lt;:secrets&gt; <span className="text-[#8B949E]">certs</span></span>
          <span>&lt;:pods&gt; <span className="text-[#8B949E]">role</span></span>
          <span>&lt;:deploy&gt; <span className="text-[#8B949E]">projects</span></span>
          <span>&lt;:svc&gt; <span className="text-[#8B949E]">contact</span></span>
        </div>
        <pre className="hidden text-xs leading-tight text-[#F0883E] sm:block" aria-hidden="true">
{` _  _______
| |/ /_   _|
| ' /  | |
| . \\  | |
|_|\\_\\ |_|`}
        </pre>
      </div>

      <div className="relative flex-1 border border-[#39C5CF] px-4 pt-5 pb-4 sm:px-5">
        <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#05070A] px-2 whitespace-nowrap text-[#39C5CF]">
          {" "}{TITLES[view]}(<span className="text-[#FF7EDB]">kartikey</span>)[{count}]{" "}
        </div>
        {view === "pods" && <PodsView />}
        {view === "secrets" && <SecretsView />}
        {view === "deploy" && <DeployView />}
        {view === "svc" && <SvcView />}
      </div>

      <div className="flex flex-wrap gap-2.5">
        <span className="bg-[#F0883E] px-2.5 py-0.5 text-[#05070A]">&lt;{view}&gt;</span>
        <a href={TOPMATE_URL} target="_blank" rel="noopener noreferrer" className="bg-[#30363D] px-2.5 py-0.5 hover:bg-[#3D444D]">&lt;topmate&gt;</a>
        <a href="https://github.com/kartikeytripathi" target="_blank" rel="noopener noreferrer" className="bg-[#30363D] px-2.5 py-0.5 hover:bg-[#3D444D]">&lt;github&gt;</a>
        <a href="https://www.linkedin.com/in/kartikeytripathi" target="_blank" rel="noopener noreferrer" className="bg-[#30363D] px-2.5 py-0.5 hover:bg-[#3D444D]">&lt;linkedin&gt;</a>
      </div>
    </div>
  );
}
