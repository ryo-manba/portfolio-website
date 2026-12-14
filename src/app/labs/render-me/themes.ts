const grid =
  "section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(235px,100%),1fr));gap:14px}h2{grid-column:1/-1}article{padding:20px}h3{margin:8px 0}small,.role{font: bold 12px monospace;text-transform:uppercase;letter-spacing:.06em}";
export const themes = [
  [
    "ポスター",
    "コバルトブルーと生成りのスイス風ポスター。大きな幾何学模様。",
    `${grid}
body{background:#f7f4eb;color:#1536ba}header{position:relative;border-top:3px solid;padding:18px 0 26px}h1{width:64%;font:900 11.5vw/.9 Arial;letter-spacing:-.085em;margin-top:4vw} .art{position:absolute;right:0;bottom:26px;width:29vw;aspect-ratio:1;border-radius:50%;background:repeating-conic-gradient(#1536ba 0 6deg,transparent 6deg 12deg)}h2{border-block:2px solid;padding:7px 0;text-transform:uppercase;letter-spacing:.1em;font-size:13px;margin:0}article{padding:9px 0 14px;border-bottom:1px solid}p{color:#293356}h3{letter-spacing:-.04em;font-size:clamp(19px,3.3vw,36px)}`,
  ],
  [
    "新聞",
    "歴史ある英字新聞の一面。縦罫線と明朝体。",
    `${grid}body{font-family:Georgia,serif;background:#f7f2e6;color:#251f18}header{text-align:center;border-block:5px double;padding:20px 0}h1{font-size:10vw;letter-spacing:-.055em}h2{text-align:center;text-transform:uppercase;letter-spacing:.18em;border-bottom:1px solid}article{border-left:1px solid;padding:0 15px}h3{font-size:27px;font-style:italic}p{font-family:serif}`,
  ],
  [
    "ターミナル",
    "緑の蛍光文字が光るレトロなターミナル。",
    "body{background:repeating-linear-gradient(#081a15 0 2px,#0a2019 2px 4px);color:#79ffad;font-family:monospace}h1{font-size:8vw;text-shadow:0 0 15px #45ff8a66}h2{background:#79ffad;color:#081a15;padding:4px}article{border-bottom:1px dashed #41865f}small{color:#ffd77a}p{color:#dafbe2}",
  ],
  [
    "美術館",
    "現代美術館の展覧会。抽象画と広い余白。",
    `${grid}body{background:#fafafa;color:#242321}h1{font:italic 10vw Georgia}.art{height:24vw;margin-top:2rem;background:radial-gradient(circle at 65% 50%,#fc4527 0 15%,transparent 15.2%),linear-gradient(120deg,#d7c8ad 40%,#222 40% 60%,#e4dacc 60%)}article{padding:0 0 30px}h3{font:normal 24px Georgia}small{color:#815330}`,
  ],
  [
    "ゲーム",
    "ドット絵RPGのステータス画面。紫のウインドウと金色の見出し。",
    `${grid}body{background:#191536;color:white;font-family:monospace}article,header{background:linear-gradient(#433688,#261f58);border:5px double #efeaff;box-shadow:5px 5px #050412;padding:15px}small,.role,h2{color:#ffdc78}h1{font-size:7vw;text-shadow:3px 3px #131030}h3{color:#9bffda}`,
  ],
  [
    "履歴書",
    "採用担当者向けの簡潔な職務紹介。紺と白で読みやすく。",
    "body{color:#183861}h1{font-size:7vw}h2{border-bottom:3px solid}article{border-bottom:1px solid #bbc7db}small{color:#416486}p{color:#324153}@media(min-width:600px){article{display:grid;grid-template-columns:28% 1fr}p{grid-column:2}}",
  ],
  [
    "夜空",
    "深夜の星空と大きな月。幻想的なグラデーション。",
    `${grid}body{color:white;background:radial-gradient(ellipse at top right,#65538e,#171939 55%,#0a0e24)}header{position:relative}h1{font:normal 9vw Georgia;width:62%}.art{position:absolute;top:0;right:4%;width:23vw;aspect-ratio:1;border-radius:50%;background:linear-gradient(135deg,#fffbd4,#daa6bd);box-shadow:0 0 60px #ffcba866}article{background:#ffffff0c;border:1px solid #ffffff40;border-radius:18px}small{color:#ffdaae}`,
  ],
  [
    "90年代",
    "1990年代の個人ホームページ。原色と立体的な枠。",
    "body{background:#008080;font-family:monospace}main{margin:4vw;background:silver;border:5px outset white;padding:12px}header{color:white;background:navy;padding:12px}h1{font:bold 8vw Georgia}h2{text-align:center;color:purple}article{padding:10px;border:3px inset white;background:#ffffdb;margin-top:10px}h3{color:blue}small{color:#9e0033}",
  ],
] as const;
