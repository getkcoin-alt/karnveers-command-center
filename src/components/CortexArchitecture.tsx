const LAYERS: {
  id: string;
  step: string;
  title: string;
  blurb: string;
  nodes: { name: string; detail: string }[];
}[] = [
  {
    id: "surfaces",
    step: "01",
    title: "Surfaces",
    blurb: "Where a task enters the system.",
    nodes: [
      { name: "Web chat — jriza.in", detail: "Streaming chat UI with live job strip" },
      { name: "Public HTTP API", detail: "Same execution loop, streamed to external clients" },
    ],
  },
  {
    id: "loop",
    step: "02",
    title: "Execution loop",
    blurb: "Plan → act → observe → verify. Nothing is answered until a tool confirms it.",
    nodes: [
      { name: "Planner", detail: "Decomposes the task, picks tools, retries and falls back" },
      { name: "Skill router", detail: "30+ expert personas — Kali Operator, SQLMap, Burp, Web Scraper" },
      { name: "Verifier", detail: "Re-checks output against observed reality before replying" },
    ],
  },
  {
    id: "tools",
    step: "03",
    title: "Execution surfaces",
    blurb: "The three places real side effects happen.",
    nodes: [
      {
        name: "Browser cluster",
        detail:
          "Stealth headless Chromium via Browserless — human typing cadence, mouse jitter, auto-scroll, proxy rotation, CapMonster for reCAPTCHA v2/v3, hCaptcha and Turnstile",
      },
      {
        name: "E2B sandbox (per chat)",
        detail:
          "Isolated Ubuntu box preloaded with nmap, sqlmap, metasploit, impacket, hashcat, python, node, git — destroyed after 5 min idle",
      },
      {
        name: "Live API calls",
        detail: "HTTP/2 traffic capture, DNS recon and third-party APIs called directly",
      },
    ],
  },
  {
    id: "jobs",
    step: "04",
    title: "Job runner",
    blurb: "Work that outlives the request.",
    nodes: [
      { name: "Detached runner", detail: "nohup + disown wrapper; 10+ minute scans survive tab closes and new turns" },
      { name: "Status poller", detail: "3-second polling drives elapsed time and the kill switch" },
    ],
  },
  {
    id: "output",
    step: "05",
    title: "Streaming + artifacts",
    blurb: "What comes back to the user.",
    nodes: [
      { name: "Streaming terminal", detail: "Token-by-token stdout in green, stderr in red, live exit codes and timers" },
      {
        name: "Artifact pipeline",
        detail:
          "/home/user/uploads/ for drag-drop input, /home/user/out/ auto-detected and returned as signed download URLs, history persisted",
      },
    ],
  },
];

export function CortexArchitecture() {
  return (
    <section aria-labelledby="architecture" className="mt-12">
      <h2 id="architecture" className="text-2xl font-semibold sm:text-3xl">
        Architecture
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        A task enters through a surface, is decomposed by the execution loop, and only leaves the
        system after a real browser, sandbox or API call has confirmed it.
      </p>

      <figure className="mt-6">
        <ol className="space-y-3">
          {LAYERS.map((layer, layerIndex) => (
            <li key={layer.id}>
              <div className="glass rounded-3xl p-5 sm:p-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                    {layer.step}
                  </span>
                  <h3 className="text-base font-semibold sm:text-lg">{layer.title}</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{layer.blurb}</p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {layer.nodes.map((node) => (
                    <div
                      key={node.name}
                      className="rounded-2xl border border-border p-4 transition-colors hover:border-accent/50"
                    >
                      <p className="text-sm font-medium">{node.name}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {layerIndex < LAYERS.length - 1 ? (
                <div aria-hidden="true" className="flex flex-col items-center py-1.5">
                  <span className="h-5 w-px bg-border" />
                  <span className="-mt-1 font-mono text-[10px] text-accent">▼</span>
                </div>
              ) : null}
            </li>
          ))}
        </ol>

        <figcaption className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Cortex Automator architecture — surfaces feed the execution loop, which drives the browser
          cluster, per-chat E2B sandbox and live APIs; long work is handed to the detached job
          runner, and results return as streamed terminal output plus signed artifact downloads.
        </figcaption>
      </figure>
    </section>
  );
}
