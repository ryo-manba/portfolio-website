const profile = {
  name: "Ryo Matsukawa",
  role: "Software Engineer",
  github: "https://github.com/ryo-manba",
  projects: [
    {
      title: "stylelint-plugin-use-baseline",
      category: "Open Source",
      description: "CSS の機能が Baseline に到達しているかをチェックする Stylelint プラグイン。",
      url: "https://github.com/ryo-manba/stylelint-plugin-use-baseline",
    },
    {
      title: "WebNN API Demo",
      category: "Machine Learning",
      description: "ブラウザ上で機械学習を試す、Web Neural Network API の実験。",
      url: "/labs/webnn",
    },
    {
      title: "Summarizer API Demo",
      category: "Language",
      description: "ブラウザの組み込み AI を使って文章を要約するデモ。",
      url: "/labs/summarizer-api",
    },
    {
      title: "Web MCP Demo",
      category: "Web Platform",
      description: "ウェブサイトの機能を AI エージェントから呼び出す実験。",
      url: "/labs/web-mcp",
    },
  ],
};

export const yaml = `${[
  `name: ${JSON.stringify(profile.name)}`,
  `role: ${JSON.stringify(profile.role)}`,
  `github: ${JSON.stringify(profile.github)}`,
  "projects:",
  ...profile.projects.map((project) =>
    [
      `  - title: ${JSON.stringify(project.title)}`,
      `    category: ${JSON.stringify(project.category)}`,
      `    description: ${JSON.stringify(project.description)}`,
      `    url: ${JSON.stringify(project.url)}`,
    ].join("\n"),
  ),
].join("\n")}\n`;

const escapeText = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const markup = `<main>
<header><span class="role">${escapeText(profile.role)}</span><h1>${escapeText(profile.name)}</h1><div class="art" aria-hidden="true"></div></header>
<section><h2>Selected work</h2>
${profile.projects
  .map(
    (p, i) =>
      `<article><small>0${i + 1} / ${escapeText(p.category)}</small><h3>${escapeText(p.title)}</h3><p>${escapeText(
        p.description,
      )}</p></article>`,
  )
  .join("\n")}
</section><footer>${escapeText(profile.github)}</footer>
</main>`;

export const base =
  "*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui;overflow-wrap:anywhere}main{padding:5vw}h1,h2,h3,p{margin:0}h1{font-size:9vw;line-height:1.02}h2{font-size:1rem;margin:1.8rem 0 .6rem}h3{font-size:1.15rem}article{padding:1rem 0}p{font-size:.87rem;line-height:1.8}footer{margin-top:2rem;font:12px monospace}";

export function readCSS(raw: string) {
  const css = (raw.match(/```(?:css)?\s*([\s\S]*?)```/i)?.[1] ?? raw).trim();
  if (
    !css.includes("{") ||
    !css.endsWith("}") ||
    css.length > 18000 ||
    /[<>\\]|@import|url\s*\(|image-set\s*\(|\/\*|(?:^|[;{])\s*content\s*:/i.test(css)
  )
    throw new Error("外部参照・コメント・追加テキストを含まない CSS のみ貼り付けてください。");
  return css;
}

export function render(css: string) {
  return `<!doctype html>
<html lang="ja"><head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeText(profile.name)}</title>
<style>${base}
${readCSS(css)}</style></head>
<body>${markup}</body></html>`;
}

export function promptFor(idea: string) {
  return `Design a responsive portfolio for this YAML. Return only a CSS stylesheet for the fixed HTML below. Use layout, typography, colors and CSS gradients creatively. Keep every fact readable at widths 320–1000px. No markdown, comments, HTML, external resources, content property, escapes or scripts. Use min-width for media queries. The empty .art is for a decorative graphic.\nDesign request: ${idea}\n\n${yaml}\nHTML:\n${markup}\nBase styles:\n${base}`;
}
