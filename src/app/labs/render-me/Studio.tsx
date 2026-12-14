"use client";
import { useEffect, useState, useRef } from "react";
import { promptFor, readCSS, render, yaml } from "./portfolio";
import { themes } from "./themes";
import "./studio.css";

type Session = { prompt: (text: string, opts: { signal: AbortSignal }) => Promise<string>; destroy: () => void };
type Model = {
  availability: (opts: typeof options) => Promise<string>;
  create: (opts: typeof options & { signal: AbortSignal }) => Promise<Session>;
};
const options = {
  expectedInputs: [{ type: "text", languages: ["ja", "en"] }],
  expectedOutputs: [{ type: "text", languages: ["en"] }],
};
function model() {
  return (window as Window & { LanguageModel?: Model }).LanguageModel;
}
const tabs = ["プレビュー", "YAML", "HTML"];
export default function Studio() {
  const [idea, setIdea] = useState<string>(themes[0][1]);
  const [design, setDesign] = useState<{ label: string; css: string }>({ label: themes[0][0], css: themes[0][2] });
  const [tab, setTab] = useState(0);
  const [status, setStatus] = useState("checking");
  const [notice, notify] = useState("");
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [manual, setManual] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const html = render(design.css);
  useEffect(() => {
    const api = model();
    if (api)
      api
        .availability(options)
        .then(setStatus)
        .catch(() => setStatus("unavailable"));
    else setStatus("unavailable");
    return () => controller.current?.abort();
  }, []);
  function apply(css: string, label: string) {
    setDesign({ css: readCSS(css), label });
    setTab(0);
    notify("");
    setManual(false);
  }
  async function copy() {
    setManual(true);
    try {
      await navigator.clipboard.writeText(promptFor(idea));
      notify("コピーしました。AI に貼り付け、返ってきた CSS を下に入力してください。");
    } catch {
      notify("下の依頼文を選択してコピーしてください。");
    }
  }
  async function generate() {
    const api = model();
    if (!api || busy) return;
    const task = new AbortController();
    controller.current = task;
    setBusy(true);
    notify(status === "available" ? "デザインを生成中…" : "ブラウザの AI を準備中…");
    let session: Session | undefined;
    try {
      session = await api.create({ ...options, signal: task.signal });
      setStatus("available");
      notify("デザインを生成中…");
      const result = await session.prompt(promptFor(idea), { signal: task.signal });
      if (!task.signal.aborted) apply(result, "ブラウザ AI");
    } catch {
      notify(
        task.signal.aborted ? "生成を中止しました。" : "生成できませんでした。依頼文をコピーして別の AI でも試せます。",
      );
    } finally {
      session?.destroy();
      setBusy(false);
    }
  }
  function save() {
    const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "ryo-matsukawa.html";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }
  const supported = ["available", "downloadable", "downloading"].includes(status);
  return (
    <div id="render-me">
      <div className="rm-intro">
        <h1>
          Render Me<span>.</span>
        </h1>
        <p>ひとつの YAML から、好きなデザインのポートフォリオを作る。</p>
      </div>
      <div className="rm-work">
        <aside>
          <h2>01　見本を選ぶ</h2>
          <div className="rm-themes">
            {themes.map(([label, text, css], i) => (
              <button
                key={label}
                type="button"
                disabled={busy}
                aria-pressed={design.label === label}
                onClick={() => {
                  setIdea(text);
                  apply(css, label);
                }}
              >
                <i
                  style={{
                    background: [
                      "#173dcc",
                      "#b7a980",
                      "#167050",
                      "#f34d2f",
                      "#553794",
                      "#486587",
                      "#211842",
                      "#008080",
                    ][i],
                  }}
                />
                {label}
              </button>
            ))}
          </div>
          <h2>
            <label htmlFor="rm-idea">02　AI にデザインを頼む</label>
          </h2>
          <textarea
            id="rm-idea"
            rows={4}
            value={idea}
            disabled={busy}
            maxLength={600}
            onChange={(e) => setIdea(e.target.value)}
          />
          {supported &&
            (busy ? (
              <button type="button" onClick={() => controller.current?.abort()}>
                中止
              </button>
            ) : (
              <button type="button" className="primary" disabled={!idea.trim()} onClick={generate}>
                {status === "available" ? "ブラウザ AI で生成" : "モデルをダウンロードして生成"}
              </button>
            ))}
          {!supported && status !== "checking" && (
            <p>この環境ではブラウザ AI が使えません。依頼文を ChatGPT などに渡して試せます。</p>
          )}
          <button type="button" className={supported ? "" : "primary"} disabled={!idea.trim() || busy} onClick={copy}>
            YAML と依頼文をコピー
          </button>
          <button type="button" disabled={busy} onClick={() => setManual(!manual)} aria-expanded={manual}>
            {manual ? "入力欄を閉じる" : "AI の CSS を貼り付ける"}
          </button>
          <p role="status">{notice}</p>
          {manual && (
            <div>
              <details>
                <summary>依頼文を確認</summary>
                <textarea aria-label="依頼文" readOnly value={promptFor(idea)} onFocus={(e) => e.target.select()} />
              </details>
              <textarea
                aria-label="AI の CSS"
                placeholder="body { … }"
                rows={6}
                value={input}
                maxLength={20000}
                onChange={(e) => setInput(e.target.value)}
              />
              <button
                type="button"
                disabled={!input.trim() || busy}
                onClick={() => {
                  try {
                    apply(input, "カスタム CSS");
                  } catch (e) {
                    notify(String(e));
                  }
                }}
              >
                CSS を反映
              </button>
            </div>
          )}
        </aside>
        <div className="rm-output">
          <div className="rm-toolbar">
            {tabs.map((t, i) => (
              <button type="button" key={t} aria-pressed={tab === i} onClick={() => setTab(i)}>
                {t}
              </button>
            ))}
            <button type="button" onClick={save}>
              HTML 保存 ↓
            </button>
          </div>
          {tab === 0 ? (
            <iframe title="ポートフォリオのプレビュー" sandbox="" srcDoc={html} />
          ) : (
            <pre>{tab === 1 ? yaml : html}</pre>
          )}
          <div className="rm-foot">
            <span>{design.label}　/　Ryo Matsukawa</span>
            <a href="/portfolio.yaml">portfolio.yaml ↗</a>
          </div>
        </div>
      </div>
    </div>
  );
}
