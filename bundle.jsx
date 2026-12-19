(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key2 of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key2) && key2 !== except)
          __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // global:react
  var require_react = __commonJS({
    "global:react"(exports, module) {
      module.exports = window.React;
    }
  });

  // src/App.jsx
  var import_react9 = __toESM(require_react(), 1);

  // src/components/Nav.jsx
  var import_react2 = __toESM(require_react(), 1);

  // src/data/content.js
  var PROFILE = {
    name: "\u3053\u306B\u30FC",
    nameEn: "Konny",
    vrcId: "\u3053\u306B\u30FC\uFF08Konny\uFF09",
    twitter: "Konny0329s_VRC",
    discord: "Konny0329s",
    vrcUrl: "https://vrchat.com/home/user/usr_0ce3df70-b629-4444-83ce-9425840255e1",
    intro: [
      "\u3081\u3063\u3061\u3083\u591A\u8DA3\u5473\u3067\u3059\u3002",
      "\u304D\u3063\u3068\u4F55\u304B\u3057\u3089\u3067\u4E00\u7DD2\u306B\u904A\u3079\u308B\u306F\u305A....\uFF01\uFF01"
    ],
    schedule: "\u5E73\u65E5 19:00 \u301C \u7FCC2:00 \u30FB \u571F\u65E5\u795D"
  };
  var PAL = {
    gold: "#d4af7a",
    goldHi: "#f1d9a8",
    rose: "#e8b4b8",
    roseDeep: "#c08087",
    lilac: "#c9b8e3",
    amber: "#e0bc7a",
    cream: "#f3ead6",
    blush: "#f1c8c0"
  };
  var GAMES = [
    {
      code: "LOL",
      name: "League of Legends",
      rank: "Challenger",
      years: "16",
      pct: 100,
      note: "ADC\u30E1\u30A4\u30F3\n\u8D85\u653B\u6483\u7684\u306A\u30D7\u30EC\u30A4\u30B9\u30BF\u30A4\u30EB",
      a1: PAL.goldHi,
      a2: PAL.lilac,
      tag: "MOBA"
    },
    {
      code: "TFT",
      name: "Teamfight Tactics",
      rank: "Grandmaster",
      years: "5",
      pct: 92,
      note: "\u30AA\u30FC\u30C8\u30C1\u30A7\u30B9\u306F\u3084\u3081\u3089\u308C\u306A\u3044\u3002\nTFT\u3082\u30C1\u30E3\u30EC\u30F3\u30B8\u30E3\u30FC\u3092\u76EE\u6307\u3057\u3066\u307E\u3059\u3002",
      a1: PAL.rose,
      a2: PAL.lilac,
      tag: "AUTO-CHESS"
    },
    {
      code: "L4D2",
      name: "Left 4 Dead 2",
      rank: "3,000+ hrs",
      years: "10+",
      pct: 100,
      note: "\u30B2\u30FC\u30E0\u4EBA\u751F\u306F\u3053\u3053\u304B\u3089\u59CB\u307E\u3063\u305F\u3002\n\u5BFE\u6226\u30E2\u30FC\u30C9\u4EE5\u5916\u3084\u308A\u307E\u305B\u3093\u3002",
      a1: PAL.amber,
      a2: PAL.blush,
      tag: "CO-OP FPS"
    },
    {
      code: "EFT",
      name: "Escape from Tarkov",
      alias: "\u30BF\u30EB\u30B3\u30D5",
      rank: "Kappa\u53D6\u5F97",
      years: "4",
      pct: 80,
      note: "\u3060\u3044\u305F\u3044\u751F\u9084\u3001\u305F\u307E\u306B\u5168\u30ED\u30B9\u3002\n\u4E00\u7DD2\u306B\u30EC\u30A4\u30C9\u3067\u304D\u308B\u4EBA\u52DF\u96C6\u4E2D\u3002",
      a1: PAL.gold,
      a2: PAL.amber,
      tag: "EXTRACTION"
    },
    {
      code: "INC",
      name: "Incremental Games",
      rank: "\u5EC3\u4EBA",
      years: "\u221E",
      pct: 100,
      note: "\u6570\u5B57\u304C\u5897\u3048\u308B\u3060\u3051\u3067\u5E78\u305B\u306B\u306A\u308C\u308B\u30BF\u30A4\u30D7\u3002\n\u304A\u3059\u3059\u3081\u306E\u30A4\u30F3\u30AF\u30EA\u7CFB\u304C\u3042\u308C\u3070\u6559\u3048\u3066\u3002",
      a1: PAL.lilac,
      a2: PAL.rose,
      tag: "IDLE"
    },
    {
      code: "STEAM",
      name: "Steam \u5168\u822C",
      rank: "500+ titles",
      years: "12",
      pct: 85,
      note: "\u30BB\u30FC\u30EB\u3067\u3064\u3044\u8CB7\u3046\u3001\u7A4D\u3080\u3001\u305F\u307E\u306B\u6398\u308A\u51FA\u3057\u7269\u3002\n\u4E00\u7DD2\u306B\u30DE\u30EB\u30C1\u3067\u304D\u308B\u30B2\u30FC\u30E0\u52DF\u96C6\u4E2D\u3002",
      a1: PAL.goldHi,
      a2: PAL.rose,
      tag: "VARIETY"
    }
  ];
  var COACH_TIMELINE = [
    {
      title: "SCARZ \u2014 LoL / Wild Rift \u30B3\u30FC\u30C1",
      alt: false,
      desc: "\u30D8\u30C3\u30C9\u30B3\u30FC\u30C1\u3068\u3057\u30664\u5E74\u3002LoL\u90E8\u9580\u30FBWild Rift\u90E8\u9580\u3092\u62C5\u5F53\u3057\u307E\u3057\u305F\u3002"
    },
    {
      title: "LJL \u51FA\u5834",
      alt: true,
      desc: "LJLCS\u304B\u3089\u52DD\u3061\u4E0A\u304C\u3063\u3066LJL\u306B\u51FA\u5834\u3057\u307E\u3057\u305F\u3002"
    },
    { title: "Wild Rift \u65E5\u672C 2\u4F4D", alt: false },
    {
      title: "\u30C6\u30EC\u6771 e-sports high \u51FA\u6F14",
      alt: true,
      desc: "\u30C6\u30EC\u6771\u300Ce-sports high\u300D\u306B30\u5206\xD78\u56DE\u51FA\u6F14\u3002"
    }
  ];
  var PROJECTS = [
    {
      name: "Saori VTuber Site",
      url: "https://saori-vtuber-site.vercel.app/",
      role: "DESIGN + DEV",
      year: "2024",
      status: "LIVE",
      desc: "VTuber\u3055\u304A\u308A\u3055\u3093\u516C\u5F0F\u30B5\u30A4\u30C8\u3002\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u30FB\u914D\u4FE1\u544A\u77E5\u30FB\u30B0\u30C3\u30BA\u5C0E\u7DDA\u307E\u3067\u4E00\u901A\u308A\u3002",
      features: [
        "\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB / \u81EA\u5DF1\u7D39\u4ECB\u30DA\u30FC\u30B8",
        "\u914D\u4FE1\u30B9\u30B1\u30B8\u30E5\u30FC\u30EB\u8868\u793A",
        "\u30B0\u30C3\u30BA\u30FBSNS\u5C0E\u7DDA",
        "\u30EC\u30B9\u30DD\u30F3\u30B7\u30D6\u5BFE\u5FDC"
      ],
      ph1: "#2a1a32",
      ph2: "#4a2a4a",
      glyph: "S"
    },
    {
      name: "Team Auto Split Tool",
      url: "https://team-auto-split-tool.vercel.app/",
      role: "PLAN + DEV",
      year: "2024",
      status: "LIVE",
      desc: "VRC\u3084\u30B2\u30FC\u30E0\u306E\u96C6\u307E\u308A\u5411\u3051\u306E\u30C1\u30FC\u30E0\u81EA\u52D5\u5206\u3051\u30C4\u30FC\u30EB\u3002\u30EC\u30FC\u30C8\u3068\u4EBA\u6570\u3092\u6307\u5B9A\u3057\u3066\u516C\u5E73\u306B\u30B7\u30E3\u30C3\u30D5\u30EB\u3002",
      features: [
        "\u30EC\u30FC\u30C8\u5165\u529B\u3067\u516C\u5E73\u306B\u5206\u3051",
        "\u4EFB\u610F\u4EBA\u6570\u306E\u30C1\u30FC\u30E0\u751F\u6210",
        "\u518D\u30B7\u30E3\u30C3\u30D5\u30EB\u3092\u5373\u53CD\u6620",
        "URL\u5171\u6709\u3067\u305D\u306E\u5834\u3067\u4F7F\u3048\u308B"
      ],
      ph1: "#2a2032",
      ph2: "#3a3050",
      glyph: "\u21C6"
    }
  ];
  var HOBBIES = [
    {
      id: "shisha",
      label: "\u30B7\u30FC\u30B7\u30E3",
      title: "Shisha \xB7 \u6C34\u7159\u8349",
      sub: "// 3\u53F0\u6240\u6301\u30FB\u30D5\u30EC\u30FC\u30D0\u30FC\u3067\u4F7F\u3044\u5206\u3051",
      photo: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_4477.jpg",
      body: "\u30CF\u30EA\u30EB\u30DE\u30E0\u30FC\u30F3150\u5468\u5E74\u30E2\u30C7\u30EB\u3001SHISHA BUCKS\u3001PATISA\u306E\u6728\u88FD\u53F0\u3092\u6301\u3063\u3066\u307E\u3059\u3002\n\u304A\u3059\u3059\u3081\u306E\u30D5\u30EC\u30FC\u30D0\u30FC\u3084\u30DF\u30C3\u30AF\u30B9\u304C\u3042\u308C\u3070\u6559\u3048\u3066\u304F\u3060\u3055\u3044\u3002"
    },
    {
      id: "yakiniku",
      label: "\u713C\u8089",
      title: "Yakiniku \xB7 \u713C\u8089",
      sub: "// \u5DDD\u5D0E\u30FB\u7ACB\u5DDD\u3042\u305F\u308A\u304C\u884C\u304D\u3064\u3051",
      photo: "\u5199\u771F/\u3054\u98EF/IMG_0252.jpg",
      body: "\u713C\u8089\u304C\u5927\u597D\u304D\u3002\n\u597D\u304D\u306A\u713C\u8089\u5C4B\u306F\u5DDD\u5D0E\u306E\u4E43\u52A9\u3001\u7ACB\u5DDD\u306E\u548C\u3042\u305F\u308A\u3002\n\u304A\u3059\u3059\u3081\u306E\u5E97\u304C\u3042\u3063\u305F\u3089\u6559\u3048\u3066\u304F\u3060\u3055\u3044\u3002"
    },
    {
      id: "karaoke",
      label: "\u30AB\u30E9\u30AA\u30B1",
      title: "Karaoke \xB7 \u30AB\u30E9\u30AA\u30B1",
      sub: "// VRC\u3067\u3082\u30EA\u30A2\u30EB\u3067\u3082",
      photo: "\u5199\u771F/VR/G00KkSga4AEGmyA.jfif",
      body: "\u30AB\u30E9\u30AA\u30B1\u304C\u597D\u304D\u3002VRC\u306E\u30AB\u30E9\u30AA\u30B1\u30EF\u30FC\u30EB\u30C9\u3082\u3088\u304F\u884C\u304D\u307E\u3059\u3002\n\u7DF4\u7FD2\u4E2D\uFF1A\u9769\u547D\u9053\u4E2D\u3001\u30D9\u30C6\u30EB\u30AE\u30A6\u30B9"
    },
    {
      id: "outing",
      label: "\u304A\u51FA\u304B\u3051",
      title: "Outing \xB7 \u304A\u51FA\u304B\u3051",
      sub: "// \u571F\u65E5\u306F\u5916\u306B\u51FA\u305F\u3044\u6D3E",
      photo: "\u5199\u771F/\u65C5/IMG_3933.jpg",
      body: "\u571F\u65E5\u306E\u7247\u65B9\u306F\u3069\u3063\u304B\u884C\u304D\u305F\u3044\uFF01\uFF01\n\u65C5\u884C\u3068\u304B\u30B0\u30E9\u30F3\u30D4\u30F3\u30B0\u3082\u3042\u308A\u3002"
    },
    {
      id: "snow",
      label: "\u30B9\u30CE\u30DC",
      title: "Snowboarding",
      sub: "// \u65B0\u5E79\u7DDA\u3067\u884C\u3051\u308B\u304B\u3089\u65B0\u6F5F\u30E1\u30A4\u30F3",
      photo: "\u5199\u771F/\u30B9\u30CE\u30DC/IMG_3997.jpg",
      body: "\u30B7\u30FC\u30BA\u30F3\u4E2D\u306F\u67081\u301C2\u56DE\u306F\u96EA\u5C71\u3002\u65B0\u5E79\u7DDA\u3067\u884C\u3051\u308B\u306E\u3067\u65B0\u6F5F\u304C\u30E1\u30A4\u30F3\u3002\nS\u5B57\u30AB\u30FC\u30D6\u306F\u666E\u901A\u306B\u6ED1\u308C\u308B\u304F\u3089\u3044\u3002"
    },
    {
      id: "poker",
      label: "\u30DD\u30FC\u30AB\u30FC",
      title: "Poker",
      sub: "// JOPT\u3084\u6226\u56FD\u30DD\u30FC\u30AB\u30FC\u306A\u3069\u306B\u3082\u53C2\u52A0",
      photo: "\u5199\u771F/\u30DD\u30FC\u30AB\u30FC/IMG_0762.jpg",
      body: "NLH\u30E1\u30A4\u30F3\u3002\nJOPT\u3084\u6226\u56FD\u30DD\u30FC\u30AB\u30FC\u306A\u3069\u3001\u5927\u578B\u30C8\u30CA\u30E1\u306B\u3082\u305F\u307E\u306B\u51FA\u307E\u3059\u3002\n\u30E9\u30A4\u30D6\u3082\u30AA\u30F3\u30E9\u30A4\u30F3\u3082\u3002"
    },
    {
      id: "escape",
      label: "\u30EA\u30A2\u30EB\u8131\u51FA",
      title: "Real Escape Game",
      sub: "// SCRAP\u5168\u822C\u304C\u597D\u304D",
      photo: "\u5199\u771F/\u8131\u51FA\u30B2\u30FC\u30E0/IMG_0496.JPG",
      body: "SCRAP\u7CFB\u306E\u8B0E\u89E3\u304D\u30FB\u30EA\u30A2\u30EB\u8131\u51FA\u304C\u597D\u304D\u3002\n\u300C\u8C6A\u83EF\u5BA2\u8239\u304B\u3089\u306E\u8131\u51FA\u300D\u304C\u4ECA\u306E\u3068\u3053\u308D\u30D9\u30B9\u30C8\u3002\n\u305C\u3072\u4E00\u7DD2\u306B\u884C\u304D\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "futsal",
      label: "\u30D5\u30C3\u30C8\u30B5\u30EB",
      title: "Futsal",
      sub: "// \u90E8\u6D3B\u30FB\u53CB\u4EBA\u3068\u5B9A\u671F\u958B\u50AC",
      photo: "\u5199\u771F/\u30D5\u30C3\u30C8\u30B5\u30EB/IMG_3424.jpg",
      body: "\u4F1A\u793E\u306E\u90E8\u6D3B\u3084\u53CB\u9054\u3068\u5B9A\u671F\u7684\u306B\u30D7\u30EC\u30FC\u3057\u3066\u307E\u3059\u3002\u30E1\u30F3\u30D0\u30FC\u52DF\u96C6\u4E2D\u3002\n\u7D4C\u9A133\u5E74\u304F\u3089\u3044\u3002"
    },
    {
      id: "art",
      label: "\u7F8E\u8853\u9928",
      title: "Art Museum",
      sub: "// \u7F8E\u8853\u9928 \xB7 teamLab \xB7 \u5E0C\u9808\u6797",
      photo: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_4528.jpg",
      body: "\u67081\u56DE\u304F\u3089\u3044\u3001\u7F8E\u8853\u9928\u3084 teamLab \u306B\u884C\u3063\u3066\u307E\u3059\u3002\n\u305D\u306E\u3042\u3068\u9EBB\u5E03\u53F0\u30D2\u30EB\u30BA\u306E\u5E0C\u9808\u6797\u3067\u4E2D\u83EF\u3092\u98DF\u3079\u308B\u306E\u304C\u5B9A\u756A\u30B3\u30FC\u30B9\u3002"
    }
  ];
  var NAV = [
    { id: "hero", label: "Home" },
    { id: "hobbies", label: "About" },
    { id: "gallery", label: "Gallery" },
    { id: "games", label: "Games" },
    { id: "dev", label: "Works" },
    { id: "career", label: "Career" },
    { id: "contact", label: "Contact" }
  ];
  if (false) {
    Object.assign(window, { PROFILE, STATS, GAMES, COACH_TIMELINE, PROJECTS, HOBBIES, NAV, PAL });
  }

  // src/components/UI.jsx
  var import_react = __toESM(require_react(), 1);
  var symbols = {
    play: /* @__PURE__ */ React.createElement("path", { d: "M6 4 19 12 6 20Z" }),
    pause: /* @__PURE__ */ React.createElement("path", { d: "M8 5v14M16 5v14", strokeWidth: "2.4" }),
    star: /* @__PURE__ */ React.createElement(
      "path",
      {
        fill: "currentColor",
        stroke: "none",
        d: "M12 0C13.4 9.5 14.5 10.6 24 12 14.5 13.4 13.4 14.5 12 24 10.6 14.5 9.5 13.4 0 12 9.5 10.6 10.6 9.5 12 0Z"
      }
    ),
    brand: /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "7.6", strokeWidth: ".85" }), /* @__PURE__ */ React.createElement("path", { d: "M5 11C-8 22 13 14 20 9Q26 4 18 7", strokeWidth: "1" }), /* @__PURE__ */ React.createElement(
      "path",
      {
        fill: "currentColor",
        stroke: "none",
        d: "M16 0Q16 6 22 6Q16 6 16 12Q16 6 10 6Q16 6 16 0M6 15Q6 19 10 19Q6 19 6 23Q6 19 2 19Q6 19 6 15"
      }
    )),
    moon: /* @__PURE__ */ React.createElement("path", { d: "M20.8 14.3A9.2 9.2 0 0 1 9.7 3.2a9.1 9.1 0 1 0 11.1 11.1Z" }),
    search: /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("circle", { cx: "10.5", cy: "10.5", r: "7" }), /* @__PURE__ */ React.createElement("path", { d: "m16 16 5.5 5.5" })),
    menu: /* @__PURE__ */ React.createElement("path", { d: "M2 8h20M7 16h15" }),
    close: /* @__PURE__ */ React.createElement("path", { d: "m5 5 14 14M5 19 19 5" }),
    arrow: /* @__PURE__ */ React.createElement("path", { d: "M4 12h16m-6-6 6 6-6 6" }),
    external: /* @__PURE__ */ React.createElement("path", { d: "M5 19 19 5M6 5h13v13" }),
    chat: /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("path", { d: "M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" }), /* @__PURE__ */ React.createElement("path", { d: "m5.5 8 2.2 5 2.2-5m3 5V8h2.7c2.5 0 2.5 3 0 3h-2.7m2.4 0 2 2" })),
    x: /* @__PURE__ */ React.createElement(
      "path",
      {
        fill: "currentColor",
        stroke: "none",
        d: "M18.9 2H22l-7.5 8.6L23 22h-6.7L11 15l-6.1 7H1.7l7.8-8.9L1.3 2h6.9l4.9 6.5L18.9 2Zm-1.2 18H19L7 3.9H5.4L17.7 20Z"
      }
    ),
    discord: /* @__PURE__ */ React.createElement(
      "path",
      {
        fill: "currentColor",
        stroke: "none",
        fillRule: "evenodd",
        d: "M5 5q2-1 4-1.4l.7 1.4q2.3-.3 4.6 0l.7-1.4Q18 4.2 20 5.5q3.6 5.6 3 12-2 1.7-6 2.8l-1.4-2.2 2.1-1.1-.5-.4q-5.2 2.4-10.4 0l-.5.4 2.1 1.1L7 20.3q-4-1.1-6-2.8Q.3 11 4 5.5ZM8 15a1.9 2.4 0 1 0 0-4.8A1.9 2.4 0 1 0 8 15Zm8 0a1.9 2.4 0 1 0 0-4.8A1.9 2.4 0 1 0 16 15Z"
      }
    ),
    shuffle: /* @__PURE__ */ React.createElement("path", { d: "M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-5q2-3 4-3h3m-3-3 3 3-3 3" })
  };
  function Icon({ name, size = 20 }) {
    return /* @__PURE__ */ React.createElement(
      "svg",
      {
        "aria-hidden": "true",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        strokeWidth: "1.6",
        fill: "none",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      symbols[name]
    );
  }
  function Heading({ en, ja }) {
    return /* @__PURE__ */ React.createElement("h2", { className: "heading" }, en, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement(Icon, { name: "star", size: 13 }), ja));
  }
  function Socials({ full = false }) {
    const [msg, setMsg] = (0, import_react.useState)("");
    const timer = (0, import_react.useRef)();
    (0, import_react.useEffect)(() => () => clearTimeout(timer.current), []);
    async function copy() {
      try {
        await navigator.clipboard.writeText(PROFILE.discord);
        setMsg("Discord ID\u3092\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F");
      } catch {
        setMsg("Discord ID\u3000" + PROFILE.discord);
      }
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMsg(""), 4500);
    }
    return /* @__PURE__ */ React.createElement("div", { className: full ? "socials full" : "socials" }, /* @__PURE__ */ React.createElement("a", { className: "primary", href: PROFILE.vrcUrl, target: "_blank", rel: "noopener noreferrer" }, /* @__PURE__ */ React.createElement(Icon, { name: "chat", size: 23 }), "VRChat\u3067\u3064\u306A\u304C\u308B", /* @__PURE__ */ React.createElement(Icon, { name: "external", size: 16 })), /* @__PURE__ */ React.createElement(
      "a",
      {
        className: "round",
        href: "https://x.com/" + PROFILE.twitter,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": "X @" + PROFILE.twitter,
        title: "@" + PROFILE.twitter
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "x", size: 19 }),
      full && "@" + PROFILE.twitter
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "round",
        onClick: copy,
        "aria-label": "Discord ID\u3092\u30B3\u30D4\u30FC " + PROFILE.discord,
        title: "Discord ID\u3092\u30B3\u30D4\u30FC"
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "discord", size: 23 }),
      full && PROFILE.discord
    ), /* @__PURE__ */ React.createElement("span", { role: "status", className: "notice" }, msg));
  }
  function Modal({ label, onClose, children, className = "", onKeyDown }) {
    const ref = (0, import_react.useRef)(null);
    (0, import_react.useLayoutEffect)(() => {
      const dialog = ref.current;
      dialog.showModal();
      return () => dialog.close();
    }, []);
    return /* @__PURE__ */ React.createElement(
      "dialog",
      {
        className,
        "aria-label": label,
        ref,
        onCancel: (event) => {
          event.stopPropagation();
          event.preventDefault();
          onClose();
        },
        onKeyDown,
        onClick: (e) => {
          if (e.target === ref.current) onClose();
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "modal-inner" }, /* @__PURE__ */ React.createElement("button", { className: "close", "aria-label": "\u9589\u3058\u308B", onClick: onClose }, /* @__PURE__ */ React.createElement(Icon, { name: "close" })), children)
    );
  }

  // src/components/Nav.jsx
  var jst = new Intl.DateTimeFormat("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Tokyo"
  });
  function Clock() {
    const [time, setTime] = (0, import_react2.useState)(() => jst.format(Date.now()));
    (0, import_react2.useEffect)(() => {
      const id = setInterval(() => setTime(jst.format(Date.now())), 1e4);
      return () => clearInterval(id);
    }, []);
    return /* @__PURE__ */ React.createElement("div", { className: "clock" }, /* @__PURE__ */ React.createElement(Icon, { name: "moon", size: 17 }), time, " JST");
  }
  function Nav({ ready, onOpenCmd, paused, toggleMotion }) {
    const progress = (0, import_react2.useRef)(null);
    const [menu, setMenu] = (0, import_react2.useState)(false);
    const [active, setActive] = (0, import_react2.useState)("hero");
    const [solid, setSolid] = (0, import_react2.useState)(false);
    (0, import_react2.useEffect)(() => {
      const sections = NAV.map((n) => document.getElementById(n.id));
      function update() {
        const range = document.documentElement.scrollHeight - window.innerHeight;
        progress.current.style.transform = "scaleX(" + Math.min(1, Math.max(0, window.scrollY / (range || 1))) + ")";
        setSolid(window.scrollY > 45);
        const current = sections.filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.38).pop();
        setActive(
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 ? "contact" : current?.id || "hero"
        );
      }
      update();
      const observer = new ResizeObserver(update);
      observer.observe(document.body);
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
      };
    }, [ready]);
    const links = /* @__PURE__ */ React.createElement("nav", { "aria-label": "\u30E1\u30A4\u30F3\u30E1\u30CB\u30E5\u30FC" }, NAV.map((n) => /* @__PURE__ */ React.createElement(
      "a",
      {
        key: n.id,
        "aria-current": n.id === active ? "location" : void 0,
        href: "#" + n.id,
        onClick: () => setMenu(false)
      },
      n.label
    )));
    return /* @__PURE__ */ React.createElement("header", { className: solid ? "solid" : "" }, /* @__PURE__ */ React.createElement("span", { ref: progress, className: "reading-progress", "aria-hidden": "true" }), /* @__PURE__ */ React.createElement("a", { className: "logo", href: "#hero" }, /* @__PURE__ */ React.createElement(Icon, { name: "brand", size: 41 }), "Konny"), links, /* @__PURE__ */ React.createElement("div", { className: "tools" }, /* @__PURE__ */ React.createElement(Clock, null), /* @__PURE__ */ React.createElement(
      "button",
      {
        "aria-label": "\u30B5\u30A4\u30C8\u5185\u691C\u7D22",
        "aria-keyshortcuts": "Control+k Meta+k",
        title: "\u691C\u7D22 (Ctrl + K)",
        onClick: onOpenCmd
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "search", size: 21 })
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "motion-toggle",
        onClick: toggleMotion,
        title: paused ? "\u52D5\u304D\u3092\u518D\u958B" : "\u52D5\u304D\u3092\u6B62\u3081\u308B",
        "aria-label": paused ? "\u52D5\u304D\u3092\u518D\u958B" : "\u52D5\u304D\u3092\u6B62\u3081\u308B"
      },
      /* @__PURE__ */ React.createElement(Icon, { name: paused ? "play" : "pause", size: 19 })
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "menu-button",
        "aria-label": "\u30E1\u30CB\u30E5\u30FC\u3092\u958B\u304F",
        "aria-expanded": menu,
        onClick: () => setMenu(true)
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "menu", size: 24 })
    )), menu && /* @__PURE__ */ React.createElement(Modal, { label: "\u30E1\u30CB\u30E5\u30FC", className: "menu", onClose: () => setMenu(false) }, links));
  }

  // src/components/Hero.jsx
  var avatars = [
    ["Silver", "avatar-silver.webp", "\u9280\u9AEA\u306B\u30B0\u30EC\u30FC\u306E\u30B8\u30E3\u30B1\u30C3\u30C8"],
    ["Winter", "avatar-winter.webp", "\u9ED2\u9AEA\u306B\u8D64\u3044\u30DE\u30D5\u30E9\u30FC"],
    ["Peach", "avatar.jpg", "\u30D4\u30F3\u30AF\u306E\u9AEA"],
    ["Classic", "avatar-alt.jpg", "\u9ED2\u9AEA\u306B\u7DD1\u306E\u77B3"]
  ];
  function Hero({ index, setIndex }) {
    const [name, file, description] = avatars[index];
    return /* @__PURE__ */ React.createElement("section", { id: "hero", "data-look": name }, /* @__PURE__ */ React.createElement("div", { className: "hero-stage" }, /* @__PURE__ */ React.createElement("div", { className: "landscape", "aria-hidden": "true" }), /* @__PURE__ */ React.createElement("div", { className: "meteors", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null)), /* @__PURE__ */ React.createElement("div", { className: "cosmos", "aria-hidden": "true" }, Array.from({ length: 28 }, (_, i) => /* @__PURE__ */ React.createElement(
      "i",
      {
        key: i,
        style: {
          left: (i * 37 + 5) % 99 + "%",
          top: (i * 61 + 7) % 93 + "%",
          animationDelay: -i * 0.73 + "s"
        }
      }
    ))), /* @__PURE__ */ React.createElement("div", { className: "portrait" }, /* @__PURE__ */ React.createElement("div", { className: "orbit back", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null)), /* @__PURE__ */ React.createElement(
      "img",
      {
        key: name,
        fetchpriority: "high",
        className: index < 2 ? "cutout" : "cameo",
        src: "/assets/" + file,
        alt: description + "\u306E\u3053\u306B\u30FC"
      }
    ), /* @__PURE__ */ React.createElement("div", { className: "orbit front" }, /* @__PURE__ */ React.createElement("i", { "aria-hidden": "true" }), /* @__PURE__ */ React.createElement("i", { "aria-hidden": "true" }), /* @__PURE__ */ React.createElement(Icon, { name: "star", size: 30 }), /* @__PURE__ */ React.createElement(Icon, { name: "star", size: 15 }), /* @__PURE__ */ React.createElement(Icon, { name: "star", size: 22 }))), /* @__PURE__ */ React.createElement("div", { className: "hero-copy" }, /* @__PURE__ */ React.createElement("div", { className: "eyebrow" }, /* @__PURE__ */ React.createElement(Icon, { name: "star", size: 17 }), "VRCHAT PROFILE"), /* @__PURE__ */ React.createElement("h1", null, PROFILE.nameEn), /* @__PURE__ */ React.createElement("div", { className: "identity" }, PROFILE.name, /* @__PURE__ */ React.createElement("span", null), " ", /* @__PURE__ */ React.createElement("a", { href: "https://x.com/" + PROFILE.twitter, target: "_blank", rel: "noopener noreferrer" }, "@", PROFILE.twitter)), /* @__PURE__ */ React.createElement("p", null, PROFILE.intro[0], /* @__PURE__ */ React.createElement("br", null), PROFILE.intro[1]), /* @__PURE__ */ React.createElement(Socials, null)), /* @__PURE__ */ React.createElement("a", { className: "scroll", href: "#hobbies" }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement(Icon, { name: "arrow", size: 19 })), "SCROLL"), /* @__PURE__ */ React.createElement("div", { className: "picker", role: "group", "aria-label": "\u30A2\u30D0\u30BF\u30FC\u3092\u5207\u308A\u66FF\u3048" }, /* @__PURE__ */ React.createElement("div", { className: "avatar-label" }, /* @__PURE__ */ React.createElement("span", null, "AVATAR"), /* @__PURE__ */ React.createElement("strong", { "aria-live": "polite" }, name)), avatars.map(([label], i) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: label,
        "aria-label": label,
        title: label,
        "aria-pressed": i === index,
        onClick: () => setIndex(i)
      },
      /* @__PURE__ */ React.createElement("img", { alt: "", src: "/assets/avatar-" + label.toLowerCase() + "-thumb.webp" })
    )))));
  }

  // src/components/Space.jsx
  var import_react3 = __toESM(require_react(), 1);
  var loadJourney = true ? null : () => null;
  function Space({ options, setReady }) {
    const canvas = (0, import_react3.useRef)(null), state = (0, import_react3.useRef)(options), engine = (0, import_react3.useRef)(null);
    (0, import_react3.useEffect)(() => {
      state.current = options;
      engine.current?.invalidate();
    }, [options]);
    (0, import_react3.useLayoutEffect)(() => {
      if (!loadJourney) return;
      let alive = true;
      const root = document.documentElement;
      function release() {
        root.classList.remove("space-ready", "space-start");
        engine.current?.dispose();
        engine.current = null;
      }
      function fail(reason) {
        if (!alive) return;
        alive = false;
        console.warn("Using the still profile.", reason);
        release();
        setReady(false);
      }
      const context = canvas.current.getContext("webgl2", {
        alpha: false,
        antialias: false,
        powerPreference: "high-performance"
      });
      if (!context) return;
      root.classList.add("space-start");
      loadJourney().then(async ({ createJourney }) => {
        if (!alive) return;
        engine.current = createJourney(context, state, () => queueMicrotask(fail));
        await engine.current.ready;
        if (!alive) return;
        root.classList.replace("space-start", "space-ready");
        setReady(true);
      }).catch(fail);
      return () => {
        alive = false;
        release();
      };
    }, [setReady]);
    return /* @__PURE__ */ React.createElement("canvas", { className: "space", "aria-hidden": "true", ref: canvas });
  }

  // src/lib/gallery.js
  var GALLERY_PAGE_SIZES = [11, 22];
  function shuffleArrayInPlace(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    return arr;
  }
  function encPhotoPath(p) {
    return p.split("/").map((seg) => encodeURIComponent(seg)).join("/");
  }
  function thumbPhotoPath(p) {
    if (!p || !p.startsWith("\u5199\u771F/")) return "";
    const parts = p.split("/");
    const file = parts[parts.length - 1].replace(/\.[^.]+$/i, ".jpg");
    return `\u5199\u771F/_thumbs/${parts.slice(1, -1).join("/")}/${file}`;
  }
  function galleryThumbSrc(it) {
    const t = it.thumb || thumbPhotoPath(it.path);
    return encPhotoPath(t || it.path);
  }

  // src/components/HobbiesSection.jsx
  function HobbiesSection({ active, setActive }) {
    const hobby = HOBBIES.find((item) => item.id === active) || HOBBIES[0];
    return /* @__PURE__ */ React.createElement("section", { id: "hobbies", className: "chapter" }, /* @__PURE__ */ React.createElement(Heading, { en: "About me", ja: "\u81EA\u5DF1\u7D39\u4ECB" }), /* @__PURE__ */ React.createElement("div", { className: "about" }, /* @__PURE__ */ React.createElement("p", { className: "about-copy" }, /* @__PURE__ */ React.createElement("span", null, "\u5E73\u65E5\u306E\u591C\u306FVRChat\u3084PC\u30B2\u30FC\u30E0\u3001"), /* @__PURE__ */ React.createElement("span", null, "\u4F11\u65E5\u306F\u65C5\u884C\u3084\u7F8E\u8853\u9928\u3078\u3002"), /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("span", null, "\u7F8E\u5473\u3057\u3044\u30B7\u30FC\u30B7\u30E3\u3068\u304B\u30A2\u30D7\u30EA\u3068\u304B\u4F5C\u3063\u3066\u307E\u3059\uFF01"), /* @__PURE__ */ React.createElement("span", null, "\u6C17\u8EFD\u306B\u8A98\u3063\u3066\u304F\u3060\u3055\u3044\uFF01")), /* @__PURE__ */ React.createElement("dl", null, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("dt", null, "\u904A\u3079\u308B\u6642\u9593"), /* @__PURE__ */ React.createElement("dd", null, PROFILE.schedule)), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("dt", null, "\u8A00\u8A9E"), /* @__PURE__ */ React.createElement("dd", null, "\u65E5\u672C\u8A9E \u30FB English")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("dt", null, "\u30D7\u30EC\u30A4\u74B0\u5883"), /* @__PURE__ */ React.createElement("dd", null, "PCVR")))), /* @__PURE__ */ React.createElement("div", { className: "hobbies", id: "interests" }, /* @__PURE__ */ React.createElement("div", { className: "hobby-photo" }, /* @__PURE__ */ React.createElement(
      "img",
      {
        key: hobby.id,
        src: galleryThumbSrc({ path: hobby.photo }),
        alt: hobby.label + "\u306E\u30B9\u30CA\u30C3\u30D7",
        loading: "lazy"
      }
    )), /* @__PURE__ */ React.createElement("div", { className: "hobby-content" }, /* @__PURE__ */ React.createElement("div", { className: "eyebrow" }, /* @__PURE__ */ React.createElement(Icon, { name: "star", size: 16 }), "HOBBIES"), /* @__PURE__ */ React.createElement("div", { className: "filters", role: "group", "aria-label": "\u8DA3\u5473\u3092\u9078\u3076" }, HOBBIES.map((h) => /* @__PURE__ */ React.createElement("button", { key: h.id, "aria-pressed": h.id === hobby.id, onClick: () => setActive(h.id) }, h.label))), /* @__PURE__ */ React.createElement("div", { key: active, "aria-live": "polite" }, /* @__PURE__ */ React.createElement("h3", null, hobby.label), /* @__PURE__ */ React.createElement("p", null, hobby.body)))));
  }

  // gallery-manifest.json
  var gallery_manifest_default = {
    version: 2,
    generated: "2026-06-17T17:01:31.842501+00:00",
    count: 523,
    folderOrder: [
      "VR",
      "\u3054\u98EF",
      "\u30A2\u30FC\u30C8",
      "\u30B7\u30FC\u30B7\u30E3",
      "\u30B9\u30CE\u30DC",
      "\u30D5\u30C3\u30C8\u30B5\u30EB",
      "\u30DD\u30FC\u30AB\u30FC",
      "\u65C5",
      "\u3053\u306B\u30FC",
      "\u72AC",
      "\u8131\u51FA\u30B2\u30FC\u30E0"
    ],
    items: [
      {
        id: "a5feb286109b5f02738f",
        path: "\u5199\u771F/VR/355A4FE3-840E-44E0-A3F9-63D86254CFB9.jpg",
        category: "VR",
        file: "355A4FE3-840E-44E0-A3F9-63D86254CFB9.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/355A4FE3-840E-44E0-A3F9-63D86254CFB9.jpg"
      },
      {
        id: "73c1dadba9001e46c897",
        path: "\u5199\u771F/VR/G00KgeRacAEXYCQ.jfif",
        category: "VR",
        file: "G00KgeRacAEXYCQ.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G00KgeRacAEXYCQ.jpg"
      },
      {
        id: "d3abe224ba02ce7f7bd5",
        path: "\u5199\u771F/VR/G00Kja7awAEi50k.jfif",
        category: "VR",
        file: "G00Kja7awAEi50k.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G00Kja7awAEi50k.jpg"
      },
      {
        id: "d9bb457ad450c3435986",
        path: "\u5199\u771F/VR/G00KkSga4AEGmyA.jfif",
        category: "VR",
        file: "G00KkSga4AEGmyA.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G00KkSga4AEGmyA.jpg"
      },
      {
        id: "0cde64951d4b372925d4",
        path: "\u5199\u771F/VR/G0GENqCboAERzzR.jfif",
        category: "VR",
        file: "G0GENqCboAERzzR.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G0GENqCboAERzzR.jpg"
      },
      {
        id: "0df4625e8a3bae14f242",
        path: "\u5199\u771F/VR/G0GESSyawAAgSgK.jfif",
        category: "VR",
        file: "G0GESSyawAAgSgK.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G0GESSyawAAgSgK.jpg"
      },
      {
        id: "c95756339c94260a400c",
        path: "\u5199\u771F/VR/G0GEUoUbEAAbBiT.jfif",
        category: "VR",
        file: "G0GEUoUbEAAbBiT.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G0GEUoUbEAAbBiT.jpg"
      },
      {
        id: "0c9114eec3767a65f0f7",
        path: "\u5199\u771F/VR/G0GEVebbYAAOm6X.jfif",
        category: "VR",
        file: "G0GEVebbYAAOm6X.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G0GEVebbYAAOm6X.jpg"
      },
      {
        id: "bfb79aa7956318978d7c",
        path: "\u5199\u771F/VR/G0weB_7bcAAqJyS.jfif",
        category: "VR",
        file: "G0weB_7bcAAqJyS.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G0weB_7bcAAqJyS.jpg"
      },
      {
        id: "7778b95dc10a7af70db9",
        path: "\u5199\u771F/VR/G11XIIib0AAe2QY.jfif",
        category: "VR",
        file: "G11XIIib0AAe2QY.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G11XIIib0AAe2QY.jpg"
      },
      {
        id: "550d36bd02a3fd8d8e88",
        path: "\u5199\u771F/VR/G11XKHMbUAAJNc8.jfif",
        category: "VR",
        file: "G11XKHMbUAAJNc8.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G11XKHMbUAAJNc8.jpg"
      },
      {
        id: "2f95077f41e09cbee789",
        path: "\u5199\u771F/VR/G3orhtIXIAAoyuv.jfif",
        category: "VR",
        file: "G3orhtIXIAAoyuv.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G3orhtIXIAAoyuv.jpg"
      },
      {
        id: "42c62e0d72245e12f853",
        path: "\u5199\u771F/VR/G3ori23WQAA9Gmm.jfif",
        category: "VR",
        file: "G3ori23WQAA9Gmm.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G3ori23WQAA9Gmm.jpg"
      },
      {
        id: "efceb67e3651641fa42d",
        path: "\u5199\u771F/VR/G3ornczWUAAxV8_.jfif",
        category: "VR",
        file: "G3ornczWUAAxV8_.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G3ornczWUAAxV8_.jpg"
      },
      {
        id: "4f42ea696e9d5809d721",
        path: "\u5199\u771F/VR/G6bS83yagAATSej.jfif",
        category: "VR",
        file: "G6bS83yagAATSej.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G6bS83yagAATSej.jpg"
      },
      {
        id: "20611f7d2111e6dc4893",
        path: "\u5199\u771F/VR/G9gagDba0AADMvY.jfif",
        category: "VR",
        file: "G9gagDba0AADMvY.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/G9gagDba0AADMvY.jpg"
      },
      {
        id: "f2ef62f965a87aa32ce4",
        path: "\u5199\u771F/VR/GvYV-U6X0AAtE41.jfif",
        category: "VR",
        file: "GvYV-U6X0AAtE41.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYV-U6X0AAtE41.jpg"
      },
      {
        id: "79da4617eeea44474554",
        path: "\u5199\u771F/VR/GvYV8kAWgAAIH3i.jfif",
        category: "VR",
        file: "GvYV8kAWgAAIH3i.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYV8kAWgAAIH3i.jpg"
      },
      {
        id: "35acb6a9376adf2903a7",
        path: "\u5199\u771F/VR/GvYV9zHbUAA74V6.jfif",
        category: "VR",
        file: "GvYV9zHbUAA74V6.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYV9zHbUAA74V6.jpg"
      },
      {
        id: "644608130453b3f7194d",
        path: "\u5199\u771F/VR/GvYVqTcaYAE_410.jfif",
        category: "VR",
        file: "GvYVqTcaYAE_410.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYVqTcaYAE_410.jpg"
      },
      {
        id: "8682a9ec498134375138",
        path: "\u5199\u771F/VR/GvYVweFXQAA1aKr.jfif",
        category: "VR",
        file: "GvYVweFXQAA1aKr.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYVweFXQAA1aKr.jpg"
      },
      {
        id: "0fda35210b5dabe8fc93",
        path: "\u5199\u771F/VR/GvYVxX4WUAAnMhw.jfif",
        category: "VR",
        file: "GvYVxX4WUAAnMhw.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYVxX4WUAAnMhw.jpg"
      },
      {
        id: "f3b2fecd3208b0cbb287",
        path: "\u5199\u771F/VR/GvYW711aAAAvPpt.jfif",
        category: "VR",
        file: "GvYW711aAAAvPpt.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYW711aAAAvPpt.jpg"
      },
      {
        id: "ceb1195f567cf75b0a8c",
        path: "\u5199\u771F/VR/GvYW71gaYAAaMwk.jfif",
        category: "VR",
        file: "GvYW71gaYAAaMwk.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYW71gaYAAaMwk.jpg"
      },
      {
        id: "a3899292dcd979fda027",
        path: "\u5199\u771F/VR/GvYW71maYAMrc2r.jfif",
        category: "VR",
        file: "GvYW71maYAMrc2r.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYW71maYAMrc2r.jpg"
      },
      {
        id: "4177ff10b26ef7b2e286",
        path: "\u5199\u771F/VR/GvYW72uaYAIcg77.jfif",
        category: "VR",
        file: "GvYW72uaYAIcg77.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYW72uaYAIcg77.jpg"
      },
      {
        id: "954352cb4c1d1f5c0fdc",
        path: "\u5199\u771F/VR/GvYWbTkaMAAeMwI.jfif",
        category: "VR",
        file: "GvYWbTkaMAAeMwI.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYWbTkaMAAeMwI.jpg"
      },
      {
        id: "d5b07c04e3c0610c1e98",
        path: "\u5199\u771F/VR/GvYWdiqakAAn8uA.jfif",
        category: "VR",
        file: "GvYWdiqakAAn8uA.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYWdiqakAAn8uA.jpg"
      },
      {
        id: "3fb635ff22dd2afa4d89",
        path: "\u5199\u771F/VR/GvYWhFWbMAA87Mv.jfif",
        category: "VR",
        file: "GvYWhFWbMAA87Mv.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYWhFWbMAA87Mv.jpg"
      },
      {
        id: "468c0c0cd21f8bb804fc",
        path: "\u5199\u771F/VR/GvYWinwaYAMaCoi.jfif",
        category: "VR",
        file: "GvYWinwaYAMaCoi.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GvYWinwaYAMaCoi.jpg"
      },
      {
        id: "e8db71bafef23278a1a9",
        path: "\u5199\u771F/VR/GxpW0LZawAE30e_.jfif",
        category: "VR",
        file: "GxpW0LZawAE30e_.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GxpW0LZawAE30e_.jpg"
      },
      {
        id: "d62a2b688ed4ffda85e8",
        path: "\u5199\u771F/VR/GxpW1kmbUAAjNKb.jfif",
        category: "VR",
        file: "GxpW1kmbUAAjNKb.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GxpW1kmbUAAjNKb.jpg"
      },
      {
        id: "1eabb5bfa23e0a09161f",
        path: "\u5199\u771F/VR/GxpW4M3awAE8MFn.jfif",
        category: "VR",
        file: "GxpW4M3awAE8MFn.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GxpW4M3awAE8MFn.jpg"
      },
      {
        id: "a2846100876fc47b41d9",
        path: "\u5199\u771F/VR/GxpW5g6aUAA9NEu.jfif",
        category: "VR",
        file: "GxpW5g6aUAA9NEu.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GxpW5g6aUAA9NEu.jpg"
      },
      {
        id: "1a7b3bbaa9958112127b",
        path: "\u5199\u771F/VR/GyzC0RGbEAErRPD.jfif",
        category: "VR",
        file: "GyzC0RGbEAErRPD.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GyzC0RGbEAErRPD.jpg"
      },
      {
        id: "488b649d70b768c04675",
        path: "\u5199\u771F/VR/GyzC5vSagAElLkf.jfif",
        category: "VR",
        file: "GyzC5vSagAElLkf.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GyzC5vSagAElLkf.jpg"
      },
      {
        id: "4cf9490a1cf7a30fe387",
        path: "\u5199\u771F/VR/GyzCju2aoAAVqsm.jfif",
        category: "VR",
        file: "GyzCju2aoAAVqsm.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GyzCju2aoAAVqsm.jpg"
      },
      {
        id: "3595489dd4008e3d66a7",
        path: "\u5199\u771F/VR/GyzCwhTbwAAxFhq.jfif",
        category: "VR",
        file: "GyzCwhTbwAAxFhq.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GyzCwhTbwAAxFhq.jpg"
      },
      {
        id: "25e081e14cf8ae824611",
        path: "\u5199\u771F/VR/GyzD1NzagAA7VY4.jfif",
        category: "VR",
        file: "GyzD1NzagAA7VY4.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GyzD1NzagAA7VY4.jpg"
      },
      {
        id: "3ff97ade6dbc5fbb3011",
        path: "\u5199\u771F/VR/GyzD4npaQAAUHAn.jfif",
        category: "VR",
        file: "GyzD4npaQAAUHAn.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GyzD4npaQAAUHAn.jpg"
      },
      {
        id: "4893d573ddc07162a4e6",
        path: "\u5199\u771F/VR/GyzD6MgaEAAtmVD.jfif",
        category: "VR",
        file: "GyzD6MgaEAAtmVD.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GyzD6MgaEAAtmVD.jpg"
      },
      {
        id: "f2962b398b0ad7695ca4",
        path: "\u5199\u771F/VR/GyzDCzXaEAAwPnD.jfif",
        category: "VR",
        file: "GyzDCzXaEAAwPnD.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GyzDCzXaEAAwPnD.jpg"
      },
      {
        id: "eaebfaf7579b37a4dafb",
        path: "\u5199\u771F/VR/GyzDEtVa0AEYGW6.jfif",
        category: "VR",
        file: "GyzDEtVa0AEYGW6.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GyzDEtVa0AEYGW6.jpg"
      },
      {
        id: "9c2355d7c192365e2fe8",
        path: "\u5199\u771F/VR/GyzDGcWaMAAXNfl.jfif",
        category: "VR",
        file: "GyzDGcWaMAAXNfl.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GyzDGcWaMAAXNfl.jpg"
      },
      {
        id: "fc953ea7dc4b4de87ba8",
        path: "\u5199\u771F/VR/GyzDI4gbIAAA2aW.jfif",
        category: "VR",
        file: "GyzDI4gbIAAA2aW.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GyzDI4gbIAAA2aW.jpg"
      },
      {
        id: "ec60d410ac8b143023b8",
        path: "\u5199\u771F/VR/GyzEACYbYAAAeJ4.jfif",
        category: "VR",
        file: "GyzEACYbYAAAeJ4.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/GyzEACYbYAAAeJ4.jpg"
      },
      {
        id: "7390858a612ea526a932",
        path: "\u5199\u771F/VR/HAUsWkfbMAAu3US.jfif",
        category: "VR",
        file: "HAUsWkfbMAAu3US.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/HAUsWkfbMAAu3US.jpg"
      },
      {
        id: "29e541875cff448b26bf",
        path: "\u5199\u771F/VR/HCjVHx6aYAAu64A.jfif",
        category: "VR",
        file: "HCjVHx6aYAAu64A.jfif",
        thumb: "\u5199\u771F/_thumbs/VR/HCjVHx6aYAAu64A.jpg"
      },
      {
        id: "7fbd8ac963c5347c5d74",
        path: "\u5199\u771F/VR/IMG_2215.JPG",
        category: "VR",
        file: "IMG_2215.JPG",
        thumb: "\u5199\u771F/_thumbs/VR/IMG_2215.jpg"
      },
      {
        id: "b1a56cfd4f7589712177",
        path: "\u5199\u771F/VR/IMG_2216.JPG",
        category: "VR",
        file: "IMG_2216.JPG",
        thumb: "\u5199\u771F/_thumbs/VR/IMG_2216.jpg"
      },
      {
        id: "d622773e76055e2e1624",
        path: "\u5199\u771F/VR/IMG_3501.JPG",
        category: "VR",
        file: "IMG_3501.JPG",
        thumb: "\u5199\u771F/_thumbs/VR/IMG_3501.jpg"
      },
      {
        id: "688a076706268fdd146a",
        path: "\u5199\u771F/VR/IMG_3502.JPG",
        category: "VR",
        file: "IMG_3502.JPG",
        thumb: "\u5199\u771F/_thumbs/VR/IMG_3502.jpg"
      },
      {
        id: "d90820d78837806350ad",
        path: "\u5199\u771F/VR/IMG_3503.JPG",
        category: "VR",
        file: "IMG_3503.JPG",
        thumb: "\u5199\u771F/_thumbs/VR/IMG_3503.jpg"
      },
      {
        id: "3194dbc29183f5b354c7",
        path: "\u5199\u771F/VR/IMG_3618.JPG",
        category: "VR",
        file: "IMG_3618.JPG",
        thumb: "\u5199\u771F/_thumbs/VR/IMG_3618.jpg"
      },
      {
        id: "296c03f6e66dd51ef6ed",
        path: "\u5199\u771F/VR/IMG_4132.JPG",
        category: "VR",
        file: "IMG_4132.JPG",
        thumb: "\u5199\u771F/_thumbs/VR/IMG_4132.jpg"
      },
      {
        id: "022f7eed853359f188f4",
        path: "\u5199\u771F/VR/IMG_4133.JPG",
        category: "VR",
        file: "IMG_4133.JPG",
        thumb: "\u5199\u771F/_thumbs/VR/IMG_4133.jpg"
      },
      {
        id: "42551bc0dc7170b7eeb6",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-06-06.689_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-06-06.689_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-06-06.689_1920x1080.jpg"
      },
      {
        id: "101b53cd012120798b2d",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-07-09.844_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-07-09.844_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-07-09.844_1920x1080.jpg"
      },
      {
        id: "18817f4f70a30ca661cc",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-12-19.133_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-12-19.133_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-12-19.133_1920x1080.jpg"
      },
      {
        id: "94cb48d8315d473f87e9",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-29-34.405_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-29-34.405_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-29-34.405_1920x1080.jpg"
      },
      {
        id: "794a589824d33204820d",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-29-37.417_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-29-37.417_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-29-37.417_1920x1080.jpg"
      },
      {
        id: "e676689925aa71121103",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-29-42.812_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-29-42.812_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-29-42.812_1920x1080.jpg"
      },
      {
        id: "9ab097fa42b384062172",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-31-33.517_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-31-33.517_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-31-33.517_1920x1080.jpg"
      },
      {
        id: "3dbe766fc800e4aba5d4",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-37-59.271_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-37-59.271_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-37-59.271_1920x1080.jpg"
      },
      {
        id: "edd87a4ae863a554027b",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-38-05.265_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-38-05.265_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-38-05.265_1920x1080.jpg"
      },
      {
        id: "2c7bcc201465d0c01329",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-38-07.835_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-38-07.835_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-38-07.835_1920x1080.jpg"
      },
      {
        id: "3d92dc2ee160d9aff9d9",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-38-15.385_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-38-15.385_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-38-15.385_1920x1080.jpg"
      },
      {
        id: "c4df9a7829cd05ce2297",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-38-20.590_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-38-20.590_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-38-20.590_1920x1080.jpg"
      },
      {
        id: "333fd297857778951680",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-39-01.612_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-39-01.612_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-39-01.612_1920x1080.jpg"
      },
      {
        id: "888d21104cd350a4c1cd",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-40-34.114_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-40-34.114_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-40-34.114_1920x1080.jpg"
      },
      {
        id: "2ad3617d17f88b13679f",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-42-18.453_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-42-18.453_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-42-18.453_1920x1080.jpg"
      },
      {
        id: "bbf0b81a4e3e0cb797be",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-52-39.883_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-52-39.883_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-52-39.883_1920x1080.jpg"
      },
      {
        id: "9d4977ff42b4866c8be5",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-52-44.465_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-52-44.465_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-52-44.465_1920x1080.jpg"
      },
      {
        id: "ee0607fa0ec9f7103318",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-54-36.391_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-54-36.391_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-54-36.391_1920x1080.jpg"
      },
      {
        id: "d5a492a32c056aa4f793",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-54-45.340_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-54-45.340_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-54-45.340_1920x1080.jpg"
      },
      {
        id: "14b617b4d51bb8bd014f",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-54-55.660_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-54-55.660_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-54-55.660_1920x1080.jpg"
      },
      {
        id: "2fb62e5f9a3dc2b7a85c",
        path: "\u5199\u771F/VR/VRChat_2025-10-19_16-55-10.912_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-19_16-55-10.912_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-19_16-55-10.912_1920x1080.jpg"
      },
      {
        id: "6e9dd54afc4d7fe35d0f",
        path: "\u5199\u771F/VR/VRChat_2025-10-20_00-07-20.847_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-20_00-07-20.847_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-20_00-07-20.847_1920x1080.jpg"
      },
      {
        id: "6a4326857e696693cbbd",
        path: "\u5199\u771F/VR/VRChat_2025-10-20_00-08-03.731_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-20_00-08-03.731_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-20_00-08-03.731_1920x1080.jpg"
      },
      {
        id: "c76163124b86130bee43",
        path: "\u5199\u771F/VR/VRChat_2025-10-26_20-22-13.722_2048x1440.jpg",
        category: "VR",
        file: "VRChat_2025-10-26_20-22-13.722_2048x1440.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-26_20-22-13.722_2048x1440.jpg"
      },
      {
        id: "5dab5e06ac12b7bee892",
        path: "\u5199\u771F/VR/VRChat_2025-10-26_20-27-13.429_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-26_20-27-13.429_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-26_20-27-13.429_1920x1080.jpg"
      },
      {
        id: "9e9e085b471e4ea73653",
        path: "\u5199\u771F/VR/VRChat_2025-10-26_20-27-16.271_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-10-26_20-27-16.271_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-10-26_20-27-16.271_1920x1080.jpg"
      },
      {
        id: "bc7c8237f910036f7749",
        path: "\u5199\u771F/VR/VRChat_2025-11-01_01-25-53.295_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-01_01-25-53.295_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-01_01-25-53.295_1920x1080.jpg"
      },
      {
        id: "043c22ce5f9cf8518206",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_15-37-03.523_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_15-37-03.523_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_15-37-03.523_1920x1080.jpg"
      },
      {
        id: "725623bf33161ef60e03",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_15-55-10.104_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_15-55-10.104_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_15-55-10.104_1920x1080.jpg"
      },
      {
        id: "3dbc2397bf44573a6f91",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_16-09-00.289_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_16-09-00.289_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_16-09-00.289_1920x1080.jpg"
      },
      {
        id: "d0158ed96e657ce71235",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_16-32-02.886_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_16-32-02.886_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_16-32-02.886_1920x1080.jpg"
      },
      {
        id: "8de27d9505c8df8e9fd7",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_16-33-55.065_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_16-33-55.065_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_16-33-55.065_1920x1080.jpg"
      },
      {
        id: "cc12b443c696235bca0f",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_16-42-11.307_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_16-42-11.307_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_16-42-11.307_1920x1080.jpg"
      },
      {
        id: "7669f32003e1208ec86e",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_16-42-47.695_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_16-42-47.695_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_16-42-47.695_1920x1080.jpg"
      },
      {
        id: "909c959d24d06ed53aa7",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_16-43-05.364_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_16-43-05.364_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_16-43-05.364_1920x1080.jpg"
      },
      {
        id: "30d36dff9b214a080ad7",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_16-43-09.089_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_16-43-09.089_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_16-43-09.089_1920x1080.jpg"
      },
      {
        id: "9ce5a9f094b2a2de3c8d",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_16-43-24.357_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_16-43-24.357_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_16-43-24.357_1920x1080.jpg"
      },
      {
        id: "0d75f5a1c4988455c088",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_16-43-35.072_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_16-43-35.072_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_16-43-35.072_1920x1080.jpg"
      },
      {
        id: "6fdfe66dfbb063b59a61",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_16-44-18.596_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_16-44-18.596_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_16-44-18.596_1920x1080.jpg"
      },
      {
        id: "cd9e74387a529945b91e",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-30-46.444_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-30-46.444_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-30-46.444_1080x1920.jpg"
      },
      {
        id: "37fc424dccb8066e2632",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-31-01.134_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-31-01.134_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-31-01.134_1080x1920.jpg"
      },
      {
        id: "44abe9e37be2a5edb8b1",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-33-01.865_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-33-01.865_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-33-01.865_1920x1080.jpg"
      },
      {
        id: "f9ac17b13b1847ba03ff",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-33-08.856_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-33-08.856_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-33-08.856_1920x1080.jpg"
      },
      {
        id: "e8d262cfd4748443f61a",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-33-17.287_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-33-17.287_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-33-17.287_1920x1080.jpg"
      },
      {
        id: "5fcc449d6b5327181977",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-33-25.950_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-33-25.950_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-33-25.950_1920x1080.jpg"
      },
      {
        id: "7dbfc744af0b31c3f90f",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-34-42.081_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-34-42.081_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-34-42.081_1080x1920.jpg"
      },
      {
        id: "fff4a7562d0b593b55ba",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-35-29.561_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-35-29.561_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-35-29.561_1080x1920.jpg"
      },
      {
        id: "9349a6d78c8dd4099ee6",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-35-49.744_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-35-49.744_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-35-49.744_1920x1080.jpg"
      },
      {
        id: "e5030dd249062598296b",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-36-13.966_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-36-13.966_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-36-13.966_1920x1080.jpg"
      },
      {
        id: "83a09b18d15097824002",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-36-37.981_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-36-37.981_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-36-37.981_1920x1080.jpg"
      },
      {
        id: "f5a5cba339e14e840c35",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-37-18.415_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-37-18.415_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-37-18.415_1920x1080.jpg"
      },
      {
        id: "f1b95244eb2044b33d8b",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-38-27.806_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-38-27.806_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-38-27.806_1920x1080.jpg"
      },
      {
        id: "6de9847ba44ea381fa2c",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-38-34.928_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-38-34.928_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-38-34.928_1080x1920.jpg"
      },
      {
        id: "ef8ed1ad859f42cb9935",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-38-59.548_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-38-59.548_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-38-59.548_1920x1080.jpg"
      },
      {
        id: "4749e7f02b53f0e05e15",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-39-42.630_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-39-42.630_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-39-42.630_1920x1080.jpg"
      },
      {
        id: "a3c8941af4b8bc0c0c01",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-39-52.860_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-39-52.860_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-39-52.860_1920x1080.jpg"
      },
      {
        id: "930d4bbd2cde00e7bcf8",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-40-02.116_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-40-02.116_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-40-02.116_1920x1080.jpg"
      },
      {
        id: "6bb1d8c16100b9f9f5f6",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-40-21.911_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-40-21.911_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-40-21.911_1920x1080.jpg"
      },
      {
        id: "bf4db8723af97a4f9220",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-40-29.263_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-40-29.263_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-40-29.263_1080x1920.jpg"
      },
      {
        id: "22d6d3b2ec8b9fdef61e",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-42-31.707_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-42-31.707_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-42-31.707_1920x1080.jpg"
      },
      {
        id: "f4f808fc181b75bde911",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-43-02.736_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-43-02.736_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-43-02.736_1920x1080.jpg"
      },
      {
        id: "2a1020416fd98ea16a18",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-43-13.206_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-43-13.206_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-43-13.206_1920x1080.jpg"
      },
      {
        id: "655cb48532eac07cf4c3",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-44-17.858_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-44-17.858_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-44-17.858_1920x1080.jpg"
      },
      {
        id: "29d485bbd88b3279fc71",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-44-23.737_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-44-23.737_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-44-23.737_1920x1080.jpg"
      },
      {
        id: "852c895e7ee3fdccf60b",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-44-26.821_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-44-26.821_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-44-26.821_1920x1080.jpg"
      },
      {
        id: "5f5d99e7158c57faf113",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-44-51.438_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-44-51.438_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-44-51.438_1920x1080.jpg"
      },
      {
        id: "715ea64be869e18ada77",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-45-01.832_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-45-01.832_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-45-01.832_1080x1920.jpg"
      },
      {
        id: "ac402c76319a4e3e3e47",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-45-38.657_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-45-38.657_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-45-38.657_1920x1080.jpg"
      },
      {
        id: "1592455a0b3947f37251",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-46-13.643_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-46-13.643_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-46-13.643_1920x1080.jpg"
      },
      {
        id: "293698dd4d65aaec1490",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-46-15.868_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-46-15.868_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-46-15.868_1920x1080.jpg"
      },
      {
        id: "58532d69bd9362847af4",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-46-36.658_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-46-36.658_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-46-36.658_1920x1080.jpg"
      },
      {
        id: "a72eed554b48b5dade62",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-46-52.152_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-46-52.152_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-46-52.152_1920x1080.jpg"
      },
      {
        id: "b6753953ae69bfbae0ce",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-47-16.676_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-47-16.676_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-47-16.676_1920x1080.jpg"
      },
      {
        id: "25fab53fc47b9ea5d56c",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-47-50.208_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-47-50.208_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-47-50.208_1920x1080.jpg"
      },
      {
        id: "3eaf889223456bb63bfc",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-48-18.831_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-48-18.831_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-48-18.831_1920x1080.jpg"
      },
      {
        id: "5527a581f13c2f83c93b",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-48-29.763_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-48-29.763_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-48-29.763_1920x1080.jpg"
      },
      {
        id: "22aa65f19e86383549f7",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-48-39.836_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-48-39.836_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-48-39.836_1920x1080.jpg"
      },
      {
        id: "43f3448867f6bcc3a18d",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-48-56.713_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-48-56.713_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-48-56.713_1920x1080.jpg"
      },
      {
        id: "67ca43ed3d6ee40bfd36",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-49-17.409_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-49-17.409_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-49-17.409_1080x1920.jpg"
      },
      {
        id: "0a36cca34827a597e086",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-49-52.484_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-49-52.484_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-49-52.484_1920x1080.jpg"
      },
      {
        id: "7a7ea51e5bfa1d25abf4",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-50-09.964_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-50-09.964_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-50-09.964_1080x1920.jpg"
      },
      {
        id: "d43beb4273030ed26647",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-50-27.516_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-50-27.516_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-50-27.516_1080x1920.jpg"
      },
      {
        id: "3fc77d628d906e1182e8",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-50-53.604_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-50-53.604_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-50-53.604_1080x1920.jpg"
      },
      {
        id: "322e2a9326e51f20aedf",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-51-05.314_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-51-05.314_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-51-05.314_1080x1920.jpg"
      },
      {
        id: "42c506e839a0013aec91",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-51-15.087_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-51-15.087_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-51-15.087_1080x1920.jpg"
      },
      {
        id: "741f8ac49ad095cf95cf",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-53-03.788_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-53-03.788_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-53-03.788_1080x1920.jpg"
      },
      {
        id: "136d83fb3d07082bde36",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-53-12.000_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-53-12.000_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-53-12.000_1920x1080.jpg"
      },
      {
        id: "9f437648fba760314c4b",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-53-13.455_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-53-13.455_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-53-13.455_1920x1080.jpg"
      },
      {
        id: "3eb3632b78ecfe30d85f",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-53-20.100_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-53-20.100_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-53-20.100_1080x1920.jpg"
      },
      {
        id: "e7ca24fa9e0ac44b4a59",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-53-25.324_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-53-25.324_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-53-25.324_1920x1080.jpg"
      },
      {
        id: "61936fcb9249cc99c7f0",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-54-35.205_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-54-35.205_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-54-35.205_1920x1080.jpg"
      },
      {
        id: "24e9a985fa0c92baf154",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-54-39.923_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-54-39.923_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-54-39.923_1080x1920.jpg"
      },
      {
        id: "a125046432ae502586df",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-55-07.893_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-55-07.893_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-55-07.893_1080x1920.jpg"
      },
      {
        id: "33c009cbdf518229f02d",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-56-07.895_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-56-07.895_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-56-07.895_1920x1080.jpg"
      },
      {
        id: "839bf6d56053e75e96c1",
        path: "\u5199\u771F/VR/VRChat_2025-11-03_20-56-13.541_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2025-11-03_20-56-13.541_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2025-11-03_20-56-13.541_1920x1080.jpg"
      },
      {
        id: "b46c55d399ed7adf9c49",
        path: "\u5199\u771F/VR/VRChat_2026-01-01_00-02-29.879_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-01-01_00-02-29.879_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-01-01_00-02-29.879_1920x1080.jpg"
      },
      {
        id: "0b504a5153198464d9be",
        path: "\u5199\u771F/VR/VRChat_2026-01-01_00-03-14.427_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-01-01_00-03-14.427_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-01-01_00-03-14.427_1920x1080.jpg"
      },
      {
        id: "7b003380189c6ef071f2",
        path: "\u5199\u771F/VR/VRChat_2026-01-01_00-39-52.651_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2026-01-01_00-39-52.651_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-01-01_00-39-52.651_1080x1920.jpg"
      },
      {
        id: "baf03712b979a4709b16",
        path: "\u5199\u771F/VR/VRChat_2026-01-01_00-40-08.737_1080x1920.jpg",
        category: "VR",
        file: "VRChat_2026-01-01_00-40-08.737_1080x1920.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-01-01_00-40-08.737_1080x1920.jpg"
      },
      {
        id: "917581980669dfe92a55",
        path: "\u5199\u771F/VR/VRChat_2026-01-01_00-47-17.241_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-01-01_00-47-17.241_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-01-01_00-47-17.241_1920x1080.jpg"
      },
      {
        id: "8b3afa6bb27f963f258b",
        path: "\u5199\u771F/VR/VRChat_2026-01-15_21-21-11.558_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-01-15_21-21-11.558_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-01-15_21-21-11.558_1920x1080.jpg"
      },
      {
        id: "15f218b575991a97d9c0",
        path: "\u5199\u771F/VR/VRChat_2026-02-05_00-03-26.925_2048x1440.jpg",
        category: "VR",
        file: "VRChat_2026-02-05_00-03-26.925_2048x1440.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-02-05_00-03-26.925_2048x1440.jpg"
      },
      {
        id: "1c0dd454279b402faafc",
        path: "\u5199\u771F/VR/VRChat_2026-02-05_00-05-50.590_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-02-05_00-05-50.590_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-02-05_00-05-50.590_1920x1080.jpg"
      },
      {
        id: "8b53424eb05e768a77f0",
        path: "\u5199\u771F/VR/VRChat_2026-02-05_00-08-40.521_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-02-05_00-08-40.521_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-02-05_00-08-40.521_1920x1080.jpg"
      },
      {
        id: "6c954c6312e941401158",
        path: "\u5199\u771F/VR/VRChat_2026-02-05_00-08-44.150_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-02-05_00-08-44.150_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-02-05_00-08-44.150_1920x1080.jpg"
      },
      {
        id: "1fda60118b0c5ca89f7f",
        path: "\u5199\u771F/VR/VRChat_2026-02-05_00-10-28.827_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-02-05_00-10-28.827_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-02-05_00-10-28.827_1920x1080.jpg"
      },
      {
        id: "2483454b94dd1e000453",
        path: "\u5199\u771F/VR/VRChat_2026-02-28_01-03-00.036_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-02-28_01-03-00.036_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-02-28_01-03-00.036_1920x1080.jpg"
      },
      {
        id: "60dc7fb56c03ba99d441",
        path: "\u5199\u771F/VR/VRChat_2026-03-08_12-02-13.982_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-03-08_12-02-13.982_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-03-08_12-02-13.982_1920x1080.jpg"
      },
      {
        id: "cf79acafdcccad2f3c7a",
        path: "\u5199\u771F/VR/VRChat_2026-03-08_12-24-20.054_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-03-08_12-24-20.054_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-03-08_12-24-20.054_1920x1080.jpg"
      },
      {
        id: "c3bce2048febad81a040",
        path: "\u5199\u771F/VR/VRChat_2026-03-27_23-04-32.759_2048x1440.jpg",
        category: "VR",
        file: "VRChat_2026-03-27_23-04-32.759_2048x1440.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-03-27_23-04-32.759_2048x1440.jpg"
      },
      {
        id: "2c17bfcacd1dbdb4bcc6",
        path: "\u5199\u771F/VR/VRChat_2026-03-29_21-24-18.740_2048x1440.jpg",
        category: "VR",
        file: "VRChat_2026-03-29_21-24-18.740_2048x1440.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-03-29_21-24-18.740_2048x1440.jpg"
      },
      {
        id: "0de12afdcbf21d9b7637",
        path: "\u5199\u771F/VR/VRChat_2026-03-29_21-38-55.887_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-03-29_21-38-55.887_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-03-29_21-38-55.887_1920x1080.jpg"
      },
      {
        id: "f201965d291f1c5510a7",
        path: "\u5199\u771F/VR/VRChat_2026-03-29_21-39-07.283_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-03-29_21-39-07.283_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-03-29_21-39-07.283_1920x1080.jpg"
      },
      {
        id: "118c25df2628f60d55b2",
        path: "\u5199\u771F/VR/VRChat_2026-03-29_21-52-51.605_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-03-29_21-52-51.605_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-03-29_21-52-51.605_1920x1080.jpg"
      },
      {
        id: "31adf6ba2e4a5aa61ecb",
        path: "\u5199\u771F/VR/VRChat_2026-03-29_22-37-33.619_2048x1440.jpg",
        category: "VR",
        file: "VRChat_2026-03-29_22-37-33.619_2048x1440.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-03-29_22-37-33.619_2048x1440.jpg"
      },
      {
        id: "a98124b3a8b7caccfdec",
        path: "\u5199\u771F/VR/VRChat_2026-03-29_22-38-42.647_2048x1440.jpg",
        category: "VR",
        file: "VRChat_2026-03-29_22-38-42.647_2048x1440.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-03-29_22-38-42.647_2048x1440.jpg"
      },
      {
        id: "fa0d478bdf7eef12512c",
        path: "\u5199\u771F/VR/VRChat_2026-03-29_22-46-14.584_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-03-29_22-46-14.584_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-03-29_22-46-14.584_1920x1080.jpg"
      },
      {
        id: "e531de9d87261a3dd132",
        path: "\u5199\u771F/VR/VRChat_2026-03-29_22-46-49.950_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-03-29_22-46-49.950_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-03-29_22-46-49.950_1920x1080.jpg"
      },
      {
        id: "63203c310b53d21164a7",
        path: "\u5199\u771F/VR/VRChat_2026-03-29_22-46-55.634_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-03-29_22-46-55.634_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-03-29_22-46-55.634_1920x1080.jpg"
      },
      {
        id: "259e1ffcea4c750fdf80",
        path: "\u5199\u771F/VR/VRChat_2026-04-18_21-04-51.285_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-04-18_21-04-51.285_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-04-18_21-04-51.285_1920x1080.jpg"
      },
      {
        id: "741cb990c7e456a4328e",
        path: "\u5199\u771F/VR/VRChat_2026-04-18_21-10-54.363_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-04-18_21-10-54.363_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-04-18_21-10-54.363_1920x1080.jpg"
      },
      {
        id: "5805c4429d02cb6adee7",
        path: "\u5199\u771F/VR/VRChat_2026-04-18_21-16-00.682_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-04-18_21-16-00.682_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-04-18_21-16-00.682_1920x1080.jpg"
      },
      {
        id: "47c630d803b82eb77a19",
        path: "\u5199\u771F/VR/VRChat_2026-04-18_21-23-10.688_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-04-18_21-23-10.688_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-04-18_21-23-10.688_1920x1080.jpg"
      },
      {
        id: "1c023ed9c068e36e00ef",
        path: "\u5199\u771F/VR/VRChat_2026-04-18_21-23-53.881_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-04-18_21-23-53.881_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-04-18_21-23-53.881_1920x1080.jpg"
      },
      {
        id: "42c60ce57105195b4589",
        path: "\u5199\u771F/VR/VRChat_2026-04-18_21-28-25.433_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-04-18_21-28-25.433_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-04-18_21-28-25.433_1920x1080.jpg"
      },
      {
        id: "0dc50cddaeaab2aee7a8",
        path: "\u5199\u771F/VR/VRChat_2026-04-18_22-04-10.381_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-04-18_22-04-10.381_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-04-18_22-04-10.381_1920x1080.jpg"
      },
      {
        id: "9a8a60336f01e2620d7a",
        path: "\u5199\u771F/VR/VRChat_2026-04-18_22-13-31.512_1920x1080.jpg",
        category: "VR",
        file: "VRChat_2026-04-18_22-13-31.512_1920x1080.jpg",
        thumb: "\u5199\u771F/_thumbs/VR/VRChat_2026-04-18_22-13-31.512_1920x1080.jpg"
      },
      {
        id: "7a120ca7d88c22969c2f",
        path: "\u5199\u771F/\u3053\u306B\u30FC/beauty_1764070234612.jpeg",
        category: "\u3053\u306B\u30FC",
        file: "beauty_1764070234612.jpeg",
        thumb: "\u5199\u771F/_thumbs/\u3053\u306B\u30FC/beauty_1764070234612.jpg"
      },
      {
        id: "f41c4cf43203ed0af13d",
        path: "\u5199\u771F/\u3053\u306B\u30FC/beauty_1764070276706.JPEG",
        category: "\u3053\u306B\u30FC",
        file: "beauty_1764070276706.JPEG",
        thumb: "\u5199\u771F/_thumbs/\u3053\u306B\u30FC/beauty_1764070276706.jpg"
      },
      {
        id: "b217c15578f01e1bced0",
        path: "\u5199\u771F/\u3053\u306B\u30FC/beauty_1772777409668.JPEG",
        category: "\u3053\u306B\u30FC",
        file: "beauty_1772777409668.JPEG",
        thumb: "\u5199\u771F/_thumbs/\u3053\u306B\u30FC/beauty_1772777409668.jpg"
      },
      {
        id: "c82d81e9418ac8cad8fe",
        path: "\u5199\u771F/\u3053\u306B\u30FC/E4E49DD7-F7CB-4F6A-ADFD-C0A1635685DE.jpg",
        category: "\u3053\u306B\u30FC",
        file: "E4E49DD7-F7CB-4F6A-ADFD-C0A1635685DE.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3053\u306B\u30FC/E4E49DD7-F7CB-4F6A-ADFD-C0A1635685DE.jpg"
      },
      {
        id: "15b894187281de856f1a",
        path: "\u5199\u771F/\u3053\u306B\u30FC/IMG_0750.JPG",
        category: "\u3053\u306B\u30FC",
        file: "IMG_0750.JPG",
        thumb: "\u5199\u771F/_thumbs/\u3053\u306B\u30FC/IMG_0750.jpg"
      },
      {
        id: "c0005934c1b0e6722939",
        path: "\u5199\u771F/\u3053\u306B\u30FC/IMG_0954.JPG",
        category: "\u3053\u306B\u30FC",
        file: "IMG_0954.JPG",
        thumb: "\u5199\u771F/_thumbs/\u3053\u306B\u30FC/IMG_0954.jpg"
      },
      {
        id: "423104b715908725392a",
        path: "\u5199\u771F/\u3054\u98EF/IMG_0238.jpg",
        category: "\u3054\u98EF",
        file: "IMG_0238.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_0238.jpg"
      },
      {
        id: "be773299e047cd250c4e",
        path: "\u5199\u771F/\u3054\u98EF/IMG_0252.jpg",
        category: "\u3054\u98EF",
        file: "IMG_0252.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_0252.jpg"
      },
      {
        id: "80baf8d3dc93ac28db92",
        path: "\u5199\u771F/\u3054\u98EF/IMG_0254.jpg",
        category: "\u3054\u98EF",
        file: "IMG_0254.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_0254.jpg"
      },
      {
        id: "c7c6c35f594ee3b1bb79",
        path: "\u5199\u771F/\u3054\u98EF/IMG_0297.jpg",
        category: "\u3054\u98EF",
        file: "IMG_0297.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_0297.jpg"
      },
      {
        id: "fadfb45cd8ab1fa68fa5",
        path: "\u5199\u771F/\u3054\u98EF/IMG_0358.jpg",
        category: "\u3054\u98EF",
        file: "IMG_0358.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_0358.jpg"
      },
      {
        id: "e905877186b456de3f24",
        path: "\u5199\u771F/\u3054\u98EF/IMG_0429.jpg",
        category: "\u3054\u98EF",
        file: "IMG_0429.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_0429.jpg"
      },
      {
        id: "9ed1a715e73234c2cb09",
        path: "\u5199\u771F/\u3054\u98EF/IMG_0663.JPG",
        category: "\u3054\u98EF",
        file: "IMG_0663.JPG",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_0663.jpg"
      },
      {
        id: "7890d3d24d339a0a8c51",
        path: "\u5199\u771F/\u3054\u98EF/IMG_0782.jpg",
        category: "\u3054\u98EF",
        file: "IMG_0782.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_0782.jpg"
      },
      {
        id: "0098b7ff6e13b6d16064",
        path: "\u5199\u771F/\u3054\u98EF/IMG_0785.jpg",
        category: "\u3054\u98EF",
        file: "IMG_0785.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_0785.jpg"
      },
      {
        id: "7a6ae3f4ab81ff5fca70",
        path: "\u5199\u771F/\u3054\u98EF/IMG_0787.jpg",
        category: "\u3054\u98EF",
        file: "IMG_0787.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_0787.jpg"
      },
      {
        id: "814775aaa1367fb4089f",
        path: "\u5199\u771F/\u3054\u98EF/IMG_0788.jpg",
        category: "\u3054\u98EF",
        file: "IMG_0788.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_0788.jpg"
      },
      {
        id: "6c6aaa410086b6e7b2be",
        path: "\u5199\u771F/\u3054\u98EF/IMG_0951.jpg",
        category: "\u3054\u98EF",
        file: "IMG_0951.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_0951.jpg"
      },
      {
        id: "3cf1c203a93c4fade3e3",
        path: "\u5199\u771F/\u3054\u98EF/IMG_0983.jpg",
        category: "\u3054\u98EF",
        file: "IMG_0983.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_0983.jpg"
      },
      {
        id: "228fb94f12088a5e3282",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1017.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1017.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1017.jpg"
      },
      {
        id: "b3c2f5f5167bf2036c4c",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1018.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1018.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1018.jpg"
      },
      {
        id: "348d0a699f1f4e742475",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1064.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1064.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1064.jpg"
      },
      {
        id: "90e59844442dc960e074",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1090.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1090.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1090.jpg"
      },
      {
        id: "c8f5572760e405aa3ecd",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1122.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1122.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1122.jpg"
      },
      {
        id: "c2536a65b694e7abc112",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1144.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1144.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1144.jpg"
      },
      {
        id: "e39b3d0240e19127d156",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1153.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1153.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1153.jpg"
      },
      {
        id: "bf5dfb0304df539a8cd9",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1435.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1435.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1435.jpg"
      },
      {
        id: "b5f508ee17c6be6c8d0d",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1437.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1437.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1437.jpg"
      },
      {
        id: "abe37e239e8bf0e5402d",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1455.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1455.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1455.jpg"
      },
      {
        id: "3248044fb15d022fda6d",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1476.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1476.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1476.jpg"
      },
      {
        id: "9f9dfb6142f1a2f30b80",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1523.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1523.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1523.jpg"
      },
      {
        id: "48a392d7faa80c900625",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1658.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1658.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1658.jpg"
      },
      {
        id: "753a731e3dcf499abb2a",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1664.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1664.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1664.jpg"
      },
      {
        id: "74e3c2fd401e8be586fd",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1718.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1718.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1718.jpg"
      },
      {
        id: "983c8c4a516514d4a0e8",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1879.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1879.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1879.jpg"
      },
      {
        id: "0994ccf568576fd89b8e",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1910.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1910.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1910.jpg"
      },
      {
        id: "455f8f5911c7c0c59639",
        path: "\u5199\u771F/\u3054\u98EF/IMG_1983.jpg",
        category: "\u3054\u98EF",
        file: "IMG_1983.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_1983.jpg"
      },
      {
        id: "91d90c294b9b845cca3c",
        path: "\u5199\u771F/\u3054\u98EF/IMG_2201.jpg",
        category: "\u3054\u98EF",
        file: "IMG_2201.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_2201.jpg"
      },
      {
        id: "fa15ac9702a08c4b046f",
        path: "\u5199\u771F/\u3054\u98EF/IMG_2430.jpg",
        category: "\u3054\u98EF",
        file: "IMG_2430.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_2430.jpg"
      },
      {
        id: "3d773a8114d484b8ae21",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3179.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3179.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3179.jpg"
      },
      {
        id: "4accf3a9be4f024dd37f",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3180.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3180.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3180.jpg"
      },
      {
        id: "e3c2f819e9298ed1b71f",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3181.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3181.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3181.jpg"
      },
      {
        id: "cacfdac9ab1cb6a3201a",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3328.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3328.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3328.jpg"
      },
      {
        id: "5077c4ccc3e3d7790d3c",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3396.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3396.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3396.jpg"
      },
      {
        id: "90208a8cb6d1eb1c0cec",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3474.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3474.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3474.jpg"
      },
      {
        id: "bddf9e066c1b2fbcc9ec",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3635.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3635.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3635.jpg"
      },
      {
        id: "b697cc26f0dacf90b8a6",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3656.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3656.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3656.jpg"
      },
      {
        id: "88b2ad46edba2d4865ef",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3679.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3679.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3679.jpg"
      },
      {
        id: "4e0e88f3a25636c1d1fb",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3753.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3753.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3753.jpg"
      },
      {
        id: "85896a412ad7539d79d5",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3756.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3756.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3756.jpg"
      },
      {
        id: "fb906dc438ae952d273d",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3786.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3786.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3786.jpg"
      },
      {
        id: "0df1722aa45aec24045c",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3813.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3813.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3813.jpg"
      },
      {
        id: "86f550eba6455075eb75",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3814.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3814.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3814.jpg"
      },
      {
        id: "b99ced70fa99741ae854",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3833.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3833.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3833.jpg"
      },
      {
        id: "5954b57bf257782ad522",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3841.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3841.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3841.jpg"
      },
      {
        id: "597679da4998e0cce6e2",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3927.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3927.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3927.jpg"
      },
      {
        id: "588afa60412a2df00898",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3935.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3935.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3935.jpg"
      },
      {
        id: "fde2a4d92a4b15864de4",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3962.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3962.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3962.jpg"
      },
      {
        id: "112ac8920e3f6c1345be",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3982.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3982.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3982.jpg"
      },
      {
        id: "20823466378fb478a735",
        path: "\u5199\u771F/\u3054\u98EF/IMG_3983.jpg",
        category: "\u3054\u98EF",
        file: "IMG_3983.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_3983.jpg"
      },
      {
        id: "021ab23a8e3850f02280",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4001.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4001.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4001.jpg"
      },
      {
        id: "eb2ccfd6d94b086c312c",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4003.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4003.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4003.jpg"
      },
      {
        id: "a09723c56bd5efe52bc5",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4016.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4016.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4016.jpg"
      },
      {
        id: "2733581b3db11e61ef20",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4020.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4020.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4020.jpg"
      },
      {
        id: "827fb3d689af86750a04",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4047.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4047.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4047.jpg"
      },
      {
        id: "8effa7fb9643fe4938d1",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4049.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4049.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4049.jpg"
      },
      {
        id: "91fc2da301a8f394eec1",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4051.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4051.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4051.jpg"
      },
      {
        id: "f31e37d8cec7d3b742f4",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4052.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4052.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4052.jpg"
      },
      {
        id: "7a1db91d0cfc3e6f2c4f",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4075.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4075.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4075.jpg"
      },
      {
        id: "654586c3b0a3132a1d77",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4080.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4080.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4080.jpg"
      },
      {
        id: "05cee5b1e3dc939eaa3b",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4086.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4086.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4086.jpg"
      },
      {
        id: "8907284e1b0bd63ccb02",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4093.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4093.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4093.jpg"
      },
      {
        id: "092df6e685e3e75b565f",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4121.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4121.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4121.jpg"
      },
      {
        id: "d7a1709369d62944f23b",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4122.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4122.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4122.jpg"
      },
      {
        id: "6f96756040a4e159d989",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4123.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4123.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4123.jpg"
      },
      {
        id: "888866db9b48b0436f52",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4146.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4146.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4146.jpg"
      },
      {
        id: "89ccd6fbc6135776ded7",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4147.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4147.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4147.jpg"
      },
      {
        id: "59c7ea5747999b97d58a",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4161.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4161.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4161.jpg"
      },
      {
        id: "541b3eb45a241f36599f",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4173.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4173.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4173.jpg"
      },
      {
        id: "e77e2f938ef50ee697ed",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4384.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4384.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4384.jpg"
      },
      {
        id: "6e43cc07644ecbdb0975",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4385.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4385.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4385.jpg"
      },
      {
        id: "6ed9e6d9d763816d71c7",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4397.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4397.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4397.jpg"
      },
      {
        id: "7e50ad032900f9ff03b9",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4400.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4400.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4400.jpg"
      },
      {
        id: "d8753d238d1482f7b096",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4443.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4443.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4443.jpg"
      },
      {
        id: "7190f88af848038819de",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4447.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4447.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4447.jpg"
      },
      {
        id: "2a67d9b8881f46648de3",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4455.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4455.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4455.jpg"
      },
      {
        id: "9f89f4818810999b3ac3",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4456.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4456.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4456.jpg"
      },
      {
        id: "cd94c58bd62e3f7edc61",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4466.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4466.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4466.jpg"
      },
      {
        id: "e55257e6ddcafea43c90",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4467.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4467.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4467.jpg"
      },
      {
        id: "6296c854033a72fd74e4",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4469.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4469.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4469.jpg"
      },
      {
        id: "85e7ec6f6275bdf4f0cb",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4470.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4470.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4470.jpg"
      },
      {
        id: "d82a5e2dfcd33615769f",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4495.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4495.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4495.jpg"
      },
      {
        id: "b98d569a85d29887915f",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4510.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4510.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4510.jpg"
      },
      {
        id: "ea00a4d8b9729d8c95b6",
        path: "\u5199\u771F/\u3054\u98EF/IMG_4511.jpg",
        category: "\u3054\u98EF",
        file: "IMG_4511.jpg",
        thumb: "\u5199\u771F/_thumbs/\u3054\u98EF/IMG_4511.jpg"
      },
      {
        id: "2b0eee4d27fe641ffcee",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2143.JPG",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2143.JPG",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2143.jpg"
      },
      {
        id: "4557b9103d4b61a69a02",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2255.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2255.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2255.jpg"
      },
      {
        id: "b93d303a49088457f442",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2260.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2260.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2260.jpg"
      },
      {
        id: "53b51fff8a41fa22568f",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2266.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2266.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2266.jpg"
      },
      {
        id: "b092674771929b3ea614",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2277.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2277.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2277.jpg"
      },
      {
        id: "54bfb269544d742869ef",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2294.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2294.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2294.jpg"
      },
      {
        id: "373989fb15af782ff634",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2295.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2295.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2295.jpg"
      },
      {
        id: "5b187196422baca8428b",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2319.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2319.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2319.jpg"
      },
      {
        id: "fffa6c4b63e2fbe2f9ff",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2323.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2323.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2323.jpg"
      },
      {
        id: "4dafe46e42f96ae14d38",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2330.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2330.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2330.jpg"
      },
      {
        id: "36dac2a7e4dc9015a157",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2338.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2338.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2338.jpg"
      },
      {
        id: "354119a48f91cd1b7ac7",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2354.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2354.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2354.jpg"
      },
      {
        id: "a2a21fe5d1ced72e7ad7",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2379.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2379.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2379.jpg"
      },
      {
        id: "2cba5bff219cf51c019f",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2407.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2407.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2407.jpg"
      },
      {
        id: "aae8250aea6034e48258",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2416.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2416.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2416.jpg"
      },
      {
        id: "84739512ad49b51f131d",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2536.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2536.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2536.jpg"
      },
      {
        id: "75adc7e21eafbce76016",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2546.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2546.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2546.jpg"
      },
      {
        id: "ee46e0af1b964c34e165",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2612.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2612.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2612.jpg"
      },
      {
        id: "a2d9f04bfaee21d2a86f",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2688.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2688.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2688.jpg"
      },
      {
        id: "2ba9add8a8cb18777160",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2690.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2690.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2690.jpg"
      },
      {
        id: "d2d5d541d806912f7cb1",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2722.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2722.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2722.jpg"
      },
      {
        id: "6da7d9d86177efe4691a",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2730.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2730.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2730.jpg"
      },
      {
        id: "dbe9239b417c8282922e",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2747.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2747.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2747.jpg"
      },
      {
        id: "2bfae321526a54651fc0",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2760.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2760.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2760.jpg"
      },
      {
        id: "524f01f1387425678d11",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2765.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2765.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2765.jpg"
      },
      {
        id: "b45740c4a0f4e3278161",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2785.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2785.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2785.jpg"
      },
      {
        id: "e4d6ecea4a2ac641f4cf",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2794.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2794.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2794.jpg"
      },
      {
        id: "b716d166e25c9be66582",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2798.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2798.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2798.jpg"
      },
      {
        id: "9784e9fb732924e1243d",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2799.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2799.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2799.jpg"
      },
      {
        id: "dd4d1c594823f70f2003",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2803.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2803.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2803.jpg"
      },
      {
        id: "3fe93505d9561cbf5480",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2812.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2812.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2812.jpg"
      },
      {
        id: "449efdd43702bfd8f60c",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2816.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2816.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2816.jpg"
      },
      {
        id: "a8cd76da1ca16c5a7e1f",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2822.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2822.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2822.jpg"
      },
      {
        id: "41dfa31e2fe94ce71278",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2823.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2823.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2823.jpg"
      },
      {
        id: "6edf170a67e3579a982c",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2824.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2824.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2824.jpg"
      },
      {
        id: "508a72507e5f10a9a4ac",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2831.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2831.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2831.jpg"
      },
      {
        id: "5aa2063b2e787bc5c922",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2842.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2842.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2842.jpg"
      },
      {
        id: "1b9c870afe5ba0b67bd6",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2848.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2848.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2848.jpg"
      },
      {
        id: "5ca73115c9abff031055",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2856.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2856.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2856.jpg"
      },
      {
        id: "807fdf9ef1646e6fb4e4",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2929.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2929.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2929.jpg"
      },
      {
        id: "cd5f7bad535dc6855fcc",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2969.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2969.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2969.jpg"
      },
      {
        id: "a59f463a0b40ec3fd3b3",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2973.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2973.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2973.jpg"
      },
      {
        id: "a95f314882e21973dc01",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_2985.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_2985.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_2985.jpg"
      },
      {
        id: "48f18c5b04506192773b",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3030.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3030.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3030.jpg"
      },
      {
        id: "6b3a7007d27c83ad6809",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3033.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3033.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3033.jpg"
      },
      {
        id: "c679503239a5fc04bafd",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3036.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3036.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3036.jpg"
      },
      {
        id: "de1d23d696c362beb582",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3044.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3044.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3044.jpg"
      },
      {
        id: "90faf0641b6e7dade391",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3069.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3069.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3069.jpg"
      },
      {
        id: "3303bee59053dbe40be6",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3081.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3081.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3081.jpg"
      },
      {
        id: "0cf8a61cd1048d0ed64e",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3098.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3098.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3098.jpg"
      },
      {
        id: "7ec25e0a2d52b61907b5",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3112.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3112.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3112.jpg"
      },
      {
        id: "8787ae1e8057894d9d02",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3123.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3123.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3123.jpg"
      },
      {
        id: "2f17afb5aa1fc9347460",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3127.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3127.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3127.jpg"
      },
      {
        id: "47341c55c62fa2afe9fa",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3130.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3130.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3130.jpg"
      },
      {
        id: "014aec5fb1e0ac1408e6",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3140.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3140.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3140.jpg"
      },
      {
        id: "a72986830176f44eb3ca",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3143.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3143.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3143.jpg"
      },
      {
        id: "c47474267d1f3ae65c2e",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3186.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3186.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3186.jpg"
      },
      {
        id: "7f26ad57d7e8c3707e48",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3190.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3190.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3190.jpg"
      },
      {
        id: "7b87f363ba52c8785b4d",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3200.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3200.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3200.jpg"
      },
      {
        id: "578348c084ffcffc2e17",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3210.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3210.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3210.jpg"
      },
      {
        id: "7c7c8579aba0620c2f45",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3211.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3211.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3211.jpg"
      },
      {
        id: "10fe8783b9ab24a5a048",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3263.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3263.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3263.jpg"
      },
      {
        id: "249a35c7898a3fb0bcea",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3288.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3288.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3288.jpg"
      },
      {
        id: "6beefbec628fe34bcab2",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3507.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3507.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3507.jpg"
      },
      {
        id: "5d514abae8ea3ad21f01",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3515.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3515.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3515.jpg"
      },
      {
        id: "e1700cdad8605dda7929",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3536.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3536.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3536.jpg"
      },
      {
        id: "0306fd57252a256bd7db",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3538.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3538.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3538.jpg"
      },
      {
        id: "1832d73465c00d45d508",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3543.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3543.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3543.jpg"
      },
      {
        id: "c85a7662ca6d8c7fe5da",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3544.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3544.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3544.jpg"
      },
      {
        id: "f36baefba684ffc5a994",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3563.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3563.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3563.jpg"
      },
      {
        id: "cf6f549fece74b4367bf",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3573.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3573.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3573.jpg"
      },
      {
        id: "497979697d689d3c5151",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3593.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3593.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3593.jpg"
      },
      {
        id: "b87e97ce3b17763eea6f",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3617.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3617.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3617.jpg"
      },
      {
        id: "3f37b584e07f8ca4ccb1",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3950.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3950.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3950.jpg"
      },
      {
        id: "e6f8dc0b21901c0a74b9",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3958.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3958.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3958.jpg"
      },
      {
        id: "15e593a4bdce1b1f4275",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_3959.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_3959.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_3959.jpg"
      },
      {
        id: "9817b52884fa3c617ad3",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_4505.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_4505.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_4505.jpg"
      },
      {
        id: "02c630e1b58d1c81de3d",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_4528.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_4528.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_4528.jpg"
      },
      {
        id: "b8aa6922862d56013735",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_4529.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_4529.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_4529.jpg"
      },
      {
        id: "46e5a48da3e61d7df95c",
        path: "\u5199\u771F/\u30A2\u30FC\u30C8/IMG_4530.jpg",
        category: "\u30A2\u30FC\u30C8",
        file: "IMG_4530.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30A2\u30FC\u30C8/IMG_4530.jpg"
      },
      {
        id: "e4b5cb51d1befa8c76c7",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_1101.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_1101.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_1101.jpg"
      },
      {
        id: "3eb02956efd250bc59a5",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_1336.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_1336.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_1336.jpg"
      },
      {
        id: "b3c71cc6110cd327efb8",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_1770.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_1770.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_1770.jpg"
      },
      {
        id: "203d93f2a4cca6371d98",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_2084.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_2084.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_2084.jpg"
      },
      {
        id: "7f5b749a2cd7e0d75723",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_2094.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_2094.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_2094.jpg"
      },
      {
        id: "e7a1295f0644c81d9726",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_3161.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_3161.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_3161.jpg"
      },
      {
        id: "4be4c46136b11cdad2ad",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_3347.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_3347.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_3347.jpg"
      },
      {
        id: "9e02c879827af7759c4b",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_3348.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_3348.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_3348.jpg"
      },
      {
        id: "497f4a39efd2a2381d03",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_3421.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_3421.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_3421.jpg"
      },
      {
        id: "7012e32441be8eba282e",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_3675.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_3675.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_3675.jpg"
      },
      {
        id: "43b41f4e255dca5cc51e",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_3691.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_3691.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_3691.jpg"
      },
      {
        id: "c998a2fb8d731e823a72",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_3696.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_3696.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_3696.jpg"
      },
      {
        id: "1ee4fb5cd6813c1e8fcf",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_3820.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_3820.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_3820.jpg"
      },
      {
        id: "cbb6e1b66c015e7910d4",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_3870.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_3870.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_3870.jpg"
      },
      {
        id: "dba233f99ebff6ab58ca",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_3967.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_3967.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_3967.jpg"
      },
      {
        id: "54534a81dbb9e9c2c44c",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_3979.JPG",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_3979.JPG",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_3979.jpg"
      },
      {
        id: "cceed8de75a1d939b224",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_3980.JPG",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_3980.JPG",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_3980.jpg"
      },
      {
        id: "095454c0d887552a3c08",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_4004.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_4004.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_4004.jpg"
      },
      {
        id: "a3cb86882ccda517db9b",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_4153.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_4153.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_4153.jpg"
      },
      {
        id: "cb251c90f92bab8e7922",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_4433.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_4433.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_4433.jpg"
      },
      {
        id: "aed47132c5f695daaca8",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_4434.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_4434.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_4434.jpg"
      },
      {
        id: "a624476d5f45504a6ff7",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_4435.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_4435.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_4435.jpg"
      },
      {
        id: "8a629614209b219b1f4f",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_4436.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_4436.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_4436.jpg"
      },
      {
        id: "34bc924d160c1021d8c4",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_4477.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_4477.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_4477.jpg"
      },
      {
        id: "3f257e7bd8a31bceb2d3",
        path: "\u5199\u771F/\u30B7\u30FC\u30B7\u30E3/IMG_6718.jpg",
        category: "\u30B7\u30FC\u30B7\u30E3",
        file: "IMG_6718.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B7\u30FC\u30B7\u30E3/IMG_6718.jpg"
      },
      {
        id: "59a00420ceb70ea059f0",
        path: "\u5199\u771F/\u30B9\u30CE\u30DC/IMG_0128.jpg",
        category: "\u30B9\u30CE\u30DC",
        file: "IMG_0128.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B9\u30CE\u30DC/IMG_0128.jpg"
      },
      {
        id: "6968997717e79dabc079",
        path: "\u5199\u771F/\u30B9\u30CE\u30DC/IMG_0150.jpg",
        category: "\u30B9\u30CE\u30DC",
        file: "IMG_0150.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B9\u30CE\u30DC/IMG_0150.jpg"
      },
      {
        id: "c921068c5e95d9517114",
        path: "\u5199\u771F/\u30B9\u30CE\u30DC/IMG_0781.jpg",
        category: "\u30B9\u30CE\u30DC",
        file: "IMG_0781.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B9\u30CE\u30DC/IMG_0781.jpg"
      },
      {
        id: "5e88688ec790a85a97b2",
        path: "\u5199\u771F/\u30B9\u30CE\u30DC/IMG_0833.jpg",
        category: "\u30B9\u30CE\u30DC",
        file: "IMG_0833.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B9\u30CE\u30DC/IMG_0833.jpg"
      },
      {
        id: "80013378a825df94082c",
        path: "\u5199\u771F/\u30B9\u30CE\u30DC/IMG_1231.jpg",
        category: "\u30B9\u30CE\u30DC",
        file: "IMG_1231.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B9\u30CE\u30DC/IMG_1231.jpg"
      },
      {
        id: "7c373d80c5aa4e657550",
        path: "\u5199\u771F/\u30B9\u30CE\u30DC/IMG_1244.jpg",
        category: "\u30B9\u30CE\u30DC",
        file: "IMG_1244.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B9\u30CE\u30DC/IMG_1244.jpg"
      },
      {
        id: "923c5fede1d9a141485c",
        path: "\u5199\u771F/\u30B9\u30CE\u30DC/IMG_2940.JPG",
        category: "\u30B9\u30CE\u30DC",
        file: "IMG_2940.JPG",
        thumb: "\u5199\u771F/_thumbs/\u30B9\u30CE\u30DC/IMG_2940.jpg"
      },
      {
        id: "e2147b228241eb66d85a",
        path: "\u5199\u771F/\u30B9\u30CE\u30DC/IMG_3997.jpg",
        category: "\u30B9\u30CE\u30DC",
        file: "IMG_3997.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30B9\u30CE\u30DC/IMG_3997.jpg"
      },
      {
        id: "ec0cde5f814fa8227df8",
        path: "\u5199\u771F/\u30D5\u30C3\u30C8\u30B5\u30EB/IMG_0714.jpg",
        category: "\u30D5\u30C3\u30C8\u30B5\u30EB",
        file: "IMG_0714.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30D5\u30C3\u30C8\u30B5\u30EB/IMG_0714.jpg"
      },
      {
        id: "660b10e7d38bbf6abd63",
        path: "\u5199\u771F/\u30D5\u30C3\u30C8\u30B5\u30EB/IMG_3424.jpg",
        category: "\u30D5\u30C3\u30C8\u30B5\u30EB",
        file: "IMG_3424.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30D5\u30C3\u30C8\u30B5\u30EB/IMG_3424.jpg"
      },
      {
        id: "75b6595f634911376138",
        path: "\u5199\u771F/\u30D5\u30C3\u30C8\u30B5\u30EB/IMG_4468.jpg",
        category: "\u30D5\u30C3\u30C8\u30B5\u30EB",
        file: "IMG_4468.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30D5\u30C3\u30C8\u30B5\u30EB/IMG_4468.jpg"
      },
      {
        id: "633787de07dfc012505e",
        path: "\u5199\u771F/\u30DD\u30FC\u30AB\u30FC/IMG_0762.jpg",
        category: "\u30DD\u30FC\u30AB\u30FC",
        file: "IMG_0762.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30DD\u30FC\u30AB\u30FC/IMG_0762.jpg"
      },
      {
        id: "4f2246a02ff1c7d5a3e4",
        path: "\u5199\u771F/\u30DD\u30FC\u30AB\u30FC/IMG_0765.jpg",
        category: "\u30DD\u30FC\u30AB\u30FC",
        file: "IMG_0765.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30DD\u30FC\u30AB\u30FC/IMG_0765.jpg"
      },
      {
        id: "f4d47a192e6af315438e",
        path: "\u5199\u771F/\u30DD\u30FC\u30AB\u30FC/IMG_0766.jpg",
        category: "\u30DD\u30FC\u30AB\u30FC",
        file: "IMG_0766.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30DD\u30FC\u30AB\u30FC/IMG_0766.jpg"
      },
      {
        id: "a60508a757c2cd7a45b9",
        path: "\u5199\u771F/\u30DD\u30FC\u30AB\u30FC/IMG_0866.jpg",
        category: "\u30DD\u30FC\u30AB\u30FC",
        file: "IMG_0866.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30DD\u30FC\u30AB\u30FC/IMG_0866.jpg"
      },
      {
        id: "1ac3498b12c80c74909e",
        path: "\u5199\u771F/\u30DD\u30FC\u30AB\u30FC/IMG_1636.jpg",
        category: "\u30DD\u30FC\u30AB\u30FC",
        file: "IMG_1636.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30DD\u30FC\u30AB\u30FC/IMG_1636.jpg"
      },
      {
        id: "e1c4a32dfcac19027fb7",
        path: "\u5199\u771F/\u30DD\u30FC\u30AB\u30FC/IMG_3622.jpg",
        category: "\u30DD\u30FC\u30AB\u30FC",
        file: "IMG_3622.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30DD\u30FC\u30AB\u30FC/IMG_3622.jpg"
      },
      {
        id: "bef45c8999120f30b3a1",
        path: "\u5199\u771F/\u30DD\u30FC\u30AB\u30FC/IMG_3660.jpg",
        category: "\u30DD\u30FC\u30AB\u30FC",
        file: "IMG_3660.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30DD\u30FC\u30AB\u30FC/IMG_3660.jpg"
      },
      {
        id: "77f3c693111fed0124dd",
        path: "\u5199\u771F/\u30DD\u30FC\u30AB\u30FC/IMG_3661.jpg",
        category: "\u30DD\u30FC\u30AB\u30FC",
        file: "IMG_3661.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30DD\u30FC\u30AB\u30FC/IMG_3661.jpg"
      },
      {
        id: "18c19f3b526f065cf028",
        path: "\u5199\u771F/\u30DD\u30FC\u30AB\u30FC/IMG_3693.jpg",
        category: "\u30DD\u30FC\u30AB\u30FC",
        file: "IMG_3693.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30DD\u30FC\u30AB\u30FC/IMG_3693.jpg"
      },
      {
        id: "b7981b38eb3039cc6258",
        path: "\u5199\u771F/\u30DD\u30FC\u30AB\u30FC/IMG_3970.jpg",
        category: "\u30DD\u30FC\u30AB\u30FC",
        file: "IMG_3970.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30DD\u30FC\u30AB\u30FC/IMG_3970.jpg"
      },
      {
        id: "2ad9226d5a3527774f4a",
        path: "\u5199\u771F/\u30DD\u30FC\u30AB\u30FC/IMG_4464.jpg",
        category: "\u30DD\u30FC\u30AB\u30FC",
        file: "IMG_4464.jpg",
        thumb: "\u5199\u771F/_thumbs/\u30DD\u30FC\u30AB\u30FC/IMG_4464.jpg"
      },
      {
        id: "e9a17cd5b3ee8f58dcdb",
        path: "\u5199\u771F/\u65C5/F18040FA-DA00-4D21-A91F-526EFF033ED6.jpg",
        category: "\u65C5",
        file: "F18040FA-DA00-4D21-A91F-526EFF033ED6.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/F18040FA-DA00-4D21-A91F-526EFF033ED6.jpg"
      },
      {
        id: "081b1897c23f0f5fde32",
        path: "\u5199\u771F/\u65C5/IMG_0312.jpg",
        category: "\u65C5",
        file: "IMG_0312.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_0312.jpg"
      },
      {
        id: "5556f8b8ed91a6ced85d",
        path: "\u5199\u771F/\u65C5/IMG_1180.jpg",
        category: "\u65C5",
        file: "IMG_1180.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_1180.jpg"
      },
      {
        id: "74986b491f939f76f838",
        path: "\u5199\u771F/\u65C5/IMG_1265.jpg",
        category: "\u65C5",
        file: "IMG_1265.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_1265.jpg"
      },
      {
        id: "d85d7a24a5adab1d53c5",
        path: "\u5199\u771F/\u65C5/IMG_1440.jpg",
        category: "\u65C5",
        file: "IMG_1440.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_1440.jpg"
      },
      {
        id: "4771d31ca23e07fed1ef",
        path: "\u5199\u771F/\u65C5/IMG_1454.jpg",
        category: "\u65C5",
        file: "IMG_1454.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_1454.jpg"
      },
      {
        id: "a84fab4f02f8a96fe19f",
        path: "\u5199\u771F/\u65C5/IMG_1489.jpg",
        category: "\u65C5",
        file: "IMG_1489.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_1489.jpg"
      },
      {
        id: "f673dfa670212a974f1f",
        path: "\u5199\u771F/\u65C5/IMG_1490.jpg",
        category: "\u65C5",
        file: "IMG_1490.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_1490.jpg"
      },
      {
        id: "61408f9ded7e9a863fcd",
        path: "\u5199\u771F/\u65C5/IMG_1542.jpg",
        category: "\u65C5",
        file: "IMG_1542.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_1542.jpg"
      },
      {
        id: "e3aa3028a04c9004960c",
        path: "\u5199\u771F/\u65C5/IMG_1745.jpg",
        category: "\u65C5",
        file: "IMG_1745.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_1745.jpg"
      },
      {
        id: "c16e036a2e38c8e28906",
        path: "\u5199\u771F/\u65C5/IMG_1779.jpg",
        category: "\u65C5",
        file: "IMG_1779.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_1779.jpg"
      },
      {
        id: "3bd4b827f3797f74e3ef",
        path: "\u5199\u771F/\u65C5/IMG_1974.jpg",
        category: "\u65C5",
        file: "IMG_1974.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_1974.jpg"
      },
      {
        id: "81eda6df580ec9a81308",
        path: "\u5199\u771F/\u65C5/IMG_1978.jpg",
        category: "\u65C5",
        file: "IMG_1978.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_1978.jpg"
      },
      {
        id: "c8c6ba1b0fde868b1a0d",
        path: "\u5199\u771F/\u65C5/IMG_2064.jpg",
        category: "\u65C5",
        file: "IMG_2064.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_2064.jpg"
      },
      {
        id: "830599b080ed90a9870b",
        path: "\u5199\u771F/\u65C5/IMG_2067.jpg",
        category: "\u65C5",
        file: "IMG_2067.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_2067.jpg"
      },
      {
        id: "08c530f5b2f35b508f78",
        path: "\u5199\u771F/\u65C5/IMG_2068.jpg",
        category: "\u65C5",
        file: "IMG_2068.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_2068.jpg"
      },
      {
        id: "0c457080d637f4d59bb3",
        path: "\u5199\u771F/\u65C5/IMG_2070.jpg",
        category: "\u65C5",
        file: "IMG_2070.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_2070.jpg"
      },
      {
        id: "85c443a2b5f3c4d18d85",
        path: "\u5199\u771F/\u65C5/IMG_2083.jpg",
        category: "\u65C5",
        file: "IMG_2083.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_2083.jpg"
      },
      {
        id: "97dc7fb98a61d146a946",
        path: "\u5199\u771F/\u65C5/IMG_2190.jpg",
        category: "\u65C5",
        file: "IMG_2190.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_2190.jpg"
      },
      {
        id: "09fb1fd9e402ccf51c1a",
        path: "\u5199\u771F/\u65C5/IMG_2482.jpg",
        category: "\u65C5",
        file: "IMG_2482.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_2482.jpg"
      },
      {
        id: "eab4af1201a383cf4854",
        path: "\u5199\u771F/\u65C5/IMG_2484.jpg",
        category: "\u65C5",
        file: "IMG_2484.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_2484.jpg"
      },
      {
        id: "562e55b97715da397778",
        path: "\u5199\u771F/\u65C5/IMG_2494.jpg",
        category: "\u65C5",
        file: "IMG_2494.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_2494.jpg"
      },
      {
        id: "20451a8f0705e92b4280",
        path: "\u5199\u771F/\u65C5/IMG_2507.jpg",
        category: "\u65C5",
        file: "IMG_2507.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_2507.jpg"
      },
      {
        id: "c8d4500e229380f2bef1",
        path: "\u5199\u771F/\u65C5/IMG_2510.jpg",
        category: "\u65C5",
        file: "IMG_2510.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_2510.jpg"
      },
      {
        id: "3b0f7cd7e22fe3c17f30",
        path: "\u5199\u771F/\u65C5/IMG_2514.jpg",
        category: "\u65C5",
        file: "IMG_2514.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_2514.jpg"
      },
      {
        id: "060fa4c4e6bb2f27c90e",
        path: "\u5199\u771F/\u65C5/IMG_3308.jpg",
        category: "\u65C5",
        file: "IMG_3308.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3308.jpg"
      },
      {
        id: "f48115719123f1d8dd42",
        path: "\u5199\u771F/\u65C5/IMG_3330.jpg",
        category: "\u65C5",
        file: "IMG_3330.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3330.jpg"
      },
      {
        id: "818b3ae7b8cee469fbcb",
        path: "\u5199\u771F/\u65C5/IMG_3333.JPG",
        category: "\u65C5",
        file: "IMG_3333.JPG",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3333.jpg"
      },
      {
        id: "89516f30e9b1c98ae160",
        path: "\u5199\u771F/\u65C5/IMG_3359.jpg",
        category: "\u65C5",
        file: "IMG_3359.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3359.jpg"
      },
      {
        id: "901c1dd54f794e023e06",
        path: "\u5199\u771F/\u65C5/IMG_3379.jpg",
        category: "\u65C5",
        file: "IMG_3379.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3379.jpg"
      },
      {
        id: "a0766c27b343c9102a38",
        path: "\u5199\u771F/\u65C5/IMG_3483.jpg",
        category: "\u65C5",
        file: "IMG_3483.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3483.jpg"
      },
      {
        id: "7b6a81da6d681a49cb2f",
        path: "\u5199\u771F/\u65C5/IMG_3484.jpg",
        category: "\u65C5",
        file: "IMG_3484.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3484.jpg"
      },
      {
        id: "a2f292b1c551a309b4d1",
        path: "\u5199\u771F/\u65C5/IMG_3614.jpg",
        category: "\u65C5",
        file: "IMG_3614.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3614.jpg"
      },
      {
        id: "f1e852af47a9a256e388",
        path: "\u5199\u771F/\u65C5/IMG_3626.jpg",
        category: "\u65C5",
        file: "IMG_3626.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3626.jpg"
      },
      {
        id: "13fd9e44e5557eb81dfd",
        path: "\u5199\u771F/\u65C5/IMG_3631.jpg",
        category: "\u65C5",
        file: "IMG_3631.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3631.jpg"
      },
      {
        id: "dc06b9b78777ad7db433",
        path: "\u5199\u771F/\u65C5/IMG_3641.jpg",
        category: "\u65C5",
        file: "IMG_3641.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3641.jpg"
      },
      {
        id: "0239e517f41a652481b8",
        path: "\u5199\u771F/\u65C5/IMG_3690.jpg",
        category: "\u65C5",
        file: "IMG_3690.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3690.jpg"
      },
      {
        id: "863a7969ba01ffd71172",
        path: "\u5199\u771F/\u65C5/IMG_3694.jpg",
        category: "\u65C5",
        file: "IMG_3694.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3694.jpg"
      },
      {
        id: "1bfb966b180ff1e6b428",
        path: "\u5199\u771F/\u65C5/IMG_3706.jpg",
        category: "\u65C5",
        file: "IMG_3706.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3706.jpg"
      },
      {
        id: "2dcf5a5b2357a60efc82",
        path: "\u5199\u771F/\u65C5/IMG_3709.jpg",
        category: "\u65C5",
        file: "IMG_3709.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3709.jpg"
      },
      {
        id: "50427242e74f6276e3a1",
        path: "\u5199\u771F/\u65C5/IMG_3716.jpg",
        category: "\u65C5",
        file: "IMG_3716.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3716.jpg"
      },
      {
        id: "9a4c883438cbb0390f1b",
        path: "\u5199\u771F/\u65C5/IMG_3802.jpg",
        category: "\u65C5",
        file: "IMG_3802.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3802.jpg"
      },
      {
        id: "b600d645abeeafe788da",
        path: "\u5199\u771F/\u65C5/IMG_3904.jpg",
        category: "\u65C5",
        file: "IMG_3904.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3904.jpg"
      },
      {
        id: "28fa46d5e3ad1f6b43ed",
        path: "\u5199\u771F/\u65C5/IMG_3909.jpg",
        category: "\u65C5",
        file: "IMG_3909.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3909.jpg"
      },
      {
        id: "1fa56c1607c724340953",
        path: "\u5199\u771F/\u65C5/IMG_3915.jpg",
        category: "\u65C5",
        file: "IMG_3915.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3915.jpg"
      },
      {
        id: "e40248f4d3eee707e704",
        path: "\u5199\u771F/\u65C5/IMG_3917.jpg",
        category: "\u65C5",
        file: "IMG_3917.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3917.jpg"
      },
      {
        id: "43588948d1b91f4227b7",
        path: "\u5199\u771F/\u65C5/IMG_3924.jpg",
        category: "\u65C5",
        file: "IMG_3924.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3924.jpg"
      },
      {
        id: "3eafe64714b748dacd28",
        path: "\u5199\u771F/\u65C5/IMG_3933.jpg",
        category: "\u65C5",
        file: "IMG_3933.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3933.jpg"
      },
      {
        id: "ff264f76df03fae80a85",
        path: "\u5199\u771F/\u65C5/IMG_3955.jpg",
        category: "\u65C5",
        file: "IMG_3955.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_3955.jpg"
      },
      {
        id: "62a074cbce864d8a9229",
        path: "\u5199\u771F/\u65C5/IMG_4078.jpg",
        category: "\u65C5",
        file: "IMG_4078.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4078.jpg"
      },
      {
        id: "ce1ee86cc4436cb1c2ef",
        path: "\u5199\u771F/\u65C5/IMG_4104.jpg",
        category: "\u65C5",
        file: "IMG_4104.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4104.jpg"
      },
      {
        id: "f3baa4703afb02f97218",
        path: "\u5199\u771F/\u65C5/IMG_4105.jpg",
        category: "\u65C5",
        file: "IMG_4105.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4105.jpg"
      },
      {
        id: "741e20a68b44f5d7294d",
        path: "\u5199\u771F/\u65C5/IMG_4106.jpg",
        category: "\u65C5",
        file: "IMG_4106.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4106.jpg"
      },
      {
        id: "afa56047ff4c8b27025f",
        path: "\u5199\u771F/\u65C5/IMG_4115.jpg",
        category: "\u65C5",
        file: "IMG_4115.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4115.jpg"
      },
      {
        id: "f831de30e8566f2e6ce5",
        path: "\u5199\u771F/\u65C5/IMG_4118.jpg",
        category: "\u65C5",
        file: "IMG_4118.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4118.jpg"
      },
      {
        id: "0ce7e2107e58dc5e3fc2",
        path: "\u5199\u771F/\u65C5/IMG_4120.jpg",
        category: "\u65C5",
        file: "IMG_4120.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4120.jpg"
      },
      {
        id: "fc1dec739fc982fc67ac",
        path: "\u5199\u771F/\u65C5/IMG_4125.jpg",
        category: "\u65C5",
        file: "IMG_4125.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4125.jpg"
      },
      {
        id: "3556076feca5b7faa030",
        path: "\u5199\u771F/\u65C5/IMG_4152.jpg",
        category: "\u65C5",
        file: "IMG_4152.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4152.jpg"
      },
      {
        id: "cd36b1550a3b8db8b609",
        path: "\u5199\u771F/\u65C5/IMG_4157.jpg",
        category: "\u65C5",
        file: "IMG_4157.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4157.jpg"
      },
      {
        id: "accafdecfd4a28f3dc3a",
        path: "\u5199\u771F/\u65C5/IMG_4176.jpg",
        category: "\u65C5",
        file: "IMG_4176.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4176.jpg"
      },
      {
        id: "f44ae5f3bf02ffc2ecf5",
        path: "\u5199\u771F/\u65C5/IMG_4185.jpg",
        category: "\u65C5",
        file: "IMG_4185.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4185.jpg"
      },
      {
        id: "bf65bba40d9ddf02daf2",
        path: "\u5199\u771F/\u65C5/IMG_4186.jpg",
        category: "\u65C5",
        file: "IMG_4186.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4186.jpg"
      },
      {
        id: "10c797acfc9dc7ede19c",
        path: "\u5199\u771F/\u65C5/IMG_4190.jpg",
        category: "\u65C5",
        file: "IMG_4190.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4190.jpg"
      },
      {
        id: "0852a2968ae068b7277b",
        path: "\u5199\u771F/\u65C5/IMG_4194.jpg",
        category: "\u65C5",
        file: "IMG_4194.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4194.jpg"
      },
      {
        id: "09dc61ccebb7712852a6",
        path: "\u5199\u771F/\u65C5/IMG_4201.jpg",
        category: "\u65C5",
        file: "IMG_4201.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4201.jpg"
      },
      {
        id: "dd58fd0f132e6b311a26",
        path: "\u5199\u771F/\u65C5/IMG_4202.jpg",
        category: "\u65C5",
        file: "IMG_4202.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4202.jpg"
      },
      {
        id: "06c6d04b641e80910393",
        path: "\u5199\u771F/\u65C5/IMG_4204.jpg",
        category: "\u65C5",
        file: "IMG_4204.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4204.jpg"
      },
      {
        id: "593723916fc86b43e3c9",
        path: "\u5199\u771F/\u65C5/IMG_4210.jpg",
        category: "\u65C5",
        file: "IMG_4210.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4210.jpg"
      },
      {
        id: "93e5ffdcb36f97d3796b",
        path: "\u5199\u771F/\u65C5/IMG_4214.jpg",
        category: "\u65C5",
        file: "IMG_4214.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4214.jpg"
      },
      {
        id: "dcb2a15c2838d85ff2bc",
        path: "\u5199\u771F/\u65C5/IMG_4218.jpg",
        category: "\u65C5",
        file: "IMG_4218.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4218.jpg"
      },
      {
        id: "830812a219eb3ca84607",
        path: "\u5199\u771F/\u65C5/IMG_4219.jpg",
        category: "\u65C5",
        file: "IMG_4219.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4219.jpg"
      },
      {
        id: "619da47fd3af55bb2a3d",
        path: "\u5199\u771F/\u65C5/IMG_4226.jpg",
        category: "\u65C5",
        file: "IMG_4226.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4226.jpg"
      },
      {
        id: "fa7132606585e0750f03",
        path: "\u5199\u771F/\u65C5/IMG_4233.jpg",
        category: "\u65C5",
        file: "IMG_4233.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4233.jpg"
      },
      {
        id: "4576536215ea6318f8f8",
        path: "\u5199\u771F/\u65C5/IMG_4251.jpg",
        category: "\u65C5",
        file: "IMG_4251.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4251.jpg"
      },
      {
        id: "dfc1aa320974dfe8c45f",
        path: "\u5199\u771F/\u65C5/IMG_4256.jpg",
        category: "\u65C5",
        file: "IMG_4256.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4256.jpg"
      },
      {
        id: "c1be08ccf9aa395a1e52",
        path: "\u5199\u771F/\u65C5/IMG_4269.jpg",
        category: "\u65C5",
        file: "IMG_4269.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4269.jpg"
      },
      {
        id: "7ae08ae866a849a0fad8",
        path: "\u5199\u771F/\u65C5/IMG_4270.jpg",
        category: "\u65C5",
        file: "IMG_4270.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4270.jpg"
      },
      {
        id: "668c86bc6ec59a1d5978",
        path: "\u5199\u771F/\u65C5/IMG_4271.jpg",
        category: "\u65C5",
        file: "IMG_4271.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4271.jpg"
      },
      {
        id: "cd6f928f4042c5ffb059",
        path: "\u5199\u771F/\u65C5/IMG_4272.jpg",
        category: "\u65C5",
        file: "IMG_4272.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4272.jpg"
      },
      {
        id: "7a17bbf69b0a4c9e5b72",
        path: "\u5199\u771F/\u65C5/IMG_4274.jpg",
        category: "\u65C5",
        file: "IMG_4274.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4274.jpg"
      },
      {
        id: "d18565ed9a137f274bab",
        path: "\u5199\u771F/\u65C5/IMG_4275.jpg",
        category: "\u65C5",
        file: "IMG_4275.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4275.jpg"
      },
      {
        id: "9329a80785ba04b4d171",
        path: "\u5199\u771F/\u65C5/IMG_4279.jpg",
        category: "\u65C5",
        file: "IMG_4279.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4279.jpg"
      },
      {
        id: "6eaad4a86dd96719cc62",
        path: "\u5199\u771F/\u65C5/IMG_4337.jpg",
        category: "\u65C5",
        file: "IMG_4337.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4337.jpg"
      },
      {
        id: "b06d8ccfaf5f3854a37c",
        path: "\u5199\u771F/\u65C5/IMG_4340.jpg",
        category: "\u65C5",
        file: "IMG_4340.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4340.jpg"
      },
      {
        id: "49d02bb0d442e6872edb",
        path: "\u5199\u771F/\u65C5/IMG_4341.jpg",
        category: "\u65C5",
        file: "IMG_4341.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4341.jpg"
      },
      {
        id: "dbe447b997fb5f077130",
        path: "\u5199\u771F/\u65C5/IMG_4345.jpg",
        category: "\u65C5",
        file: "IMG_4345.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4345.jpg"
      },
      {
        id: "23085bf004243e2154fa",
        path: "\u5199\u771F/\u65C5/IMG_4351.jpg",
        category: "\u65C5",
        file: "IMG_4351.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4351.jpg"
      },
      {
        id: "eda8638c83ef9db73612",
        path: "\u5199\u771F/\u65C5/IMG_4358.jpg",
        category: "\u65C5",
        file: "IMG_4358.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4358.jpg"
      },
      {
        id: "20c830143e462d6aa09d",
        path: "\u5199\u771F/\u65C5/IMG_4360.jpg",
        category: "\u65C5",
        file: "IMG_4360.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4360.jpg"
      },
      {
        id: "b50c7449c832921c7541",
        path: "\u5199\u771F/\u65C5/IMG_4362.jpg",
        category: "\u65C5",
        file: "IMG_4362.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4362.jpg"
      },
      {
        id: "137d0962b2e0f23b8b13",
        path: "\u5199\u771F/\u65C5/IMG_4366.jpg",
        category: "\u65C5",
        file: "IMG_4366.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4366.jpg"
      },
      {
        id: "e703333e7d5db9e653fb",
        path: "\u5199\u771F/\u65C5/IMG_4367.jpg",
        category: "\u65C5",
        file: "IMG_4367.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4367.jpg"
      },
      {
        id: "143d73e33c9127aec78b",
        path: "\u5199\u771F/\u65C5/IMG_4373.jpg",
        category: "\u65C5",
        file: "IMG_4373.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4373.jpg"
      },
      {
        id: "992dd611e43cb50c4e64",
        path: "\u5199\u771F/\u65C5/IMG_4375.jpg",
        category: "\u65C5",
        file: "IMG_4375.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4375.jpg"
      },
      {
        id: "fb3ec83d96e9913d7007",
        path: "\u5199\u771F/\u65C5/IMG_4376.jpg",
        category: "\u65C5",
        file: "IMG_4376.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4376.jpg"
      },
      {
        id: "d8ab2b167f1becaabcf2",
        path: "\u5199\u771F/\u65C5/IMG_4379.jpg",
        category: "\u65C5",
        file: "IMG_4379.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4379.jpg"
      },
      {
        id: "cc975fdc9a6e0647933d",
        path: "\u5199\u771F/\u65C5/IMG_4381.jpg",
        category: "\u65C5",
        file: "IMG_4381.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4381.jpg"
      },
      {
        id: "d665868fe0875597d546",
        path: "\u5199\u771F/\u65C5/IMG_4383.jpg",
        category: "\u65C5",
        file: "IMG_4383.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4383.jpg"
      },
      {
        id: "5aaa5cacca6eb6464516",
        path: "\u5199\u771F/\u65C5/IMG_4393.jpg",
        category: "\u65C5",
        file: "IMG_4393.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4393.jpg"
      },
      {
        id: "05006726ca0c0d787f47",
        path: "\u5199\u771F/\u65C5/IMG_4394.jpg",
        category: "\u65C5",
        file: "IMG_4394.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4394.jpg"
      },
      {
        id: "443d473b75c895b0a4a9",
        path: "\u5199\u771F/\u65C5/IMG_4398.jpg",
        category: "\u65C5",
        file: "IMG_4398.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4398.jpg"
      },
      {
        id: "d6ed45a6d0867c39bd6f",
        path: "\u5199\u771F/\u65C5/IMG_4401.jpg",
        category: "\u65C5",
        file: "IMG_4401.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4401.jpg"
      },
      {
        id: "d01c82b127af514b5690",
        path: "\u5199\u771F/\u65C5/IMG_4423.jpg",
        category: "\u65C5",
        file: "IMG_4423.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4423.jpg"
      },
      {
        id: "2c98fc53aa8b7dc8dc8d",
        path: "\u5199\u771F/\u65C5/IMG_4424.jpg",
        category: "\u65C5",
        file: "IMG_4424.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4424.jpg"
      },
      {
        id: "15845a80d1843c367aa2",
        path: "\u5199\u771F/\u65C5/IMG_4519.jpg",
        category: "\u65C5",
        file: "IMG_4519.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4519.jpg"
      },
      {
        id: "22766da1bad3524140e6",
        path: "\u5199\u771F/\u65C5/IMG_4520.jpg",
        category: "\u65C5",
        file: "IMG_4520.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4520.jpg"
      },
      {
        id: "22655b10c88906eccd54",
        path: "\u5199\u771F/\u65C5/IMG_4521.jpg",
        category: "\u65C5",
        file: "IMG_4521.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4521.jpg"
      },
      {
        id: "9f1f096eb27cd1329542",
        path: "\u5199\u771F/\u65C5/IMG_4522.jpg",
        category: "\u65C5",
        file: "IMG_4522.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4522.jpg"
      },
      {
        id: "70eafc2f93d11bcb433c",
        path: "\u5199\u771F/\u65C5/IMG_4523.jpg",
        category: "\u65C5",
        file: "IMG_4523.jpg",
        thumb: "\u5199\u771F/_thumbs/\u65C5/IMG_4523.jpg"
      },
      {
        id: "e57eb8d2a143a562e0db",
        path: "\u5199\u771F/\u72AC/IMG_1028.jpg",
        category: "\u72AC",
        file: "IMG_1028.jpg",
        thumb: "\u5199\u771F/_thumbs/\u72AC/IMG_1028.jpg"
      },
      {
        id: "e02bd333acb0fca5ecd4",
        path: "\u5199\u771F/\u72AC/IMG_1058.jpg",
        category: "\u72AC",
        file: "IMG_1058.jpg",
        thumb: "\u5199\u771F/_thumbs/\u72AC/IMG_1058.jpg"
      },
      {
        id: "d6539aa22775df2c165a",
        path: "\u5199\u771F/\u72AC/IMG_1076.jpg",
        category: "\u72AC",
        file: "IMG_1076.jpg",
        thumb: "\u5199\u771F/_thumbs/\u72AC/IMG_1076.jpg"
      },
      {
        id: "b5680b16300eed202c79",
        path: "\u5199\u771F/\u72AC/IMG_1082.jpg",
        category: "\u72AC",
        file: "IMG_1082.jpg",
        thumb: "\u5199\u771F/_thumbs/\u72AC/IMG_1082.jpg"
      },
      {
        id: "e21b546091b32c902b21",
        path: "\u5199\u771F/\u72AC/IMG_1460.jpg",
        category: "\u72AC",
        file: "IMG_1460.jpg",
        thumb: "\u5199\u771F/_thumbs/\u72AC/IMG_1460.jpg"
      },
      {
        id: "216cb7eac89b44132503",
        path: "\u5199\u771F/\u72AC/IMG_3811.JPG",
        category: "\u72AC",
        file: "IMG_3811.JPG",
        thumb: "\u5199\u771F/_thumbs/\u72AC/IMG_3811.jpg"
      },
      {
        id: "13191f87bc0dca24ebf1",
        path: "\u5199\u771F/\u8131\u51FA\u30B2\u30FC\u30E0/IMG_0496.JPG",
        category: "\u8131\u51FA\u30B2\u30FC\u30E0",
        file: "IMG_0496.JPG",
        thumb: "\u5199\u771F/_thumbs/\u8131\u51FA\u30B2\u30FC\u30E0/IMG_0496.jpg"
      },
      {
        id: "64f27dc5e8858b3a201e",
        path: "\u5199\u771F/\u8131\u51FA\u30B2\u30FC\u30E0/IMG_0755.jpg",
        category: "\u8131\u51FA\u30B2\u30FC\u30E0",
        file: "IMG_0755.jpg",
        thumb: "\u5199\u771F/_thumbs/\u8131\u51FA\u30B2\u30FC\u30E0/IMG_0755.jpg"
      },
      {
        id: "732cb928def913ed80f8",
        path: "\u5199\u771F/\u8131\u51FA\u30B2\u30FC\u30E0/IMG_1452.jpg",
        category: "\u8131\u51FA\u30B2\u30FC\u30E0",
        file: "IMG_1452.jpg",
        thumb: "\u5199\u771F/_thumbs/\u8131\u51FA\u30B2\u30FC\u30E0/IMG_1452.jpg"
      },
      {
        id: "9a1d73c0a9f8eb5c18c0",
        path: "\u5199\u771F/\u8131\u51FA\u30B2\u30FC\u30E0/IMG_2178.jpg",
        category: "\u8131\u51FA\u30B2\u30FC\u30E0",
        file: "IMG_2178.jpg",
        thumb: "\u5199\u771F/_thumbs/\u8131\u51FA\u30B2\u30FC\u30E0/IMG_2178.jpg"
      }
    ]
  };

  // src/components/GallerySection.jsx
  var import_react4 = __toESM(require_react(), 1);
  var captions = {
    "725623bf33161ef60e03": "\u9752\u3044\u6C34\u9762\u3068\u591C\u7A7A\u306B\u5E83\u304C\u308B\u82B1\u706B",
    dcb2a15c2838d85ff2bc: "\u5C71\u3092\u80CC\u666F\u306B\u54B2\u304F\u685C",
    "1eabb5bfa23e0a09161f": "\u8B0E\u89E3\u304D\u30EF\u30FC\u30EB\u30C9\u3092\u30AF\u30EA\u30A2\u3057\u3066\u8A18\u5FF5\u64AE\u5F71",
    "3eafe64714b748dacd28": "\u591C\u7A7A\u306B\u8F1D\u304F\u8679\u8272\u306E\u89B3\u89A7\u8ECA",
    e21b546091b32c902b21: "\u30AB\u30E1\u30E9\u3092\u898B\u4E0A\u3052\u308B\u8336\u8272\u3044\u72AC",
    "5d514abae8ea3ad21f01": "\u9752\u3068\u7D2B\u306B\u5149\u308B\u82B1\u306E\u30A2\u30FC\u30C8",
    "5dab5e06ac12b7bee892": "\u30CF\u30ED\u30A6\u30A3\u30F3\u306E\u98FE\u308A\u306E\u524D\u3067\u3075\u305F\u308A\u3067\u8A18\u5FF5\u64AE\u5F71",
    "5e88688ec790a85a97b2": "\u96EA\u306E\u30B2\u30EC\u30F3\u30C7",
    "7a6ae3f4ab81ff5fca70": "\u713C\u8089\u306E\u76DB\u308A\u5408\u308F\u305B",
    "741cb990c7e456a4328e": "\u8272\u3068\u308A\u3069\u308A\u306E\u5149\u306B\u5305\u307E\u308C\u305F\u30EF\u30FC\u30EB\u30C9",
    "830599b080ed90a9870b": "\u9AD8\u5C64\u968E\u304B\u3089\u898B\u305F\u6771\u4EAC\u30BF\u30EF\u30FC"
  };
  var picks = Object.keys(captions);
  var byId = new Map(gallery_manifest_default.items.map((it) => [it.id, it]));
  var featured = picks.map((id) => byId.get(id)).filter(Boolean);
  var photos = [...featured, ...gallery_manifest_default.items.filter((it) => !picks.includes(it.id))];
  var exhibits = photos.slice(0, 11);
  function Lightbox({ items, start, onClose }) {
    const [index, setIndex] = (0, import_react4.useState)(start);
    const [error, setError] = (0, import_react4.useState)(false);
    const item = items[index];
    const touch = (0, import_react4.useRef)();
    function step(delta) {
      setIndex((i) => (i + delta + items.length) % items.length);
      setError(false);
    }
    function swipe(e) {
      if (!touch.current) return;
      const x = e.changedTouches[0].clientX - touch.current.clientX;
      const y = e.changedTouches[0].clientY - touch.current.clientY;
      if (Math.abs(x) > 55 && Math.abs(x) > Math.abs(y) * 1.5) step(x < 0 ? 1 : -1);
      touch.current = null;
    }
    return /* @__PURE__ */ React.createElement(
      Modal,
      {
        className: "viewer",
        label: "\u5199\u771F\u30D7\u30EC\u30D3\u30E5\u30FC",
        onClose,
        onKeyDown: (e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }
      },
      /* @__PURE__ */ React.createElement(
        "figure",
        {
          onTouchStart: (e) => touch.current = e.touches.length === 1 ? e.touches[0] : null,
          onTouchEnd: swipe
        },
        error ? /* @__PURE__ */ React.createElement("p", null, "\u5199\u771F\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002") : /* @__PURE__ */ React.createElement(
          "img",
          {
            key: item.id,
            src: galleryThumbSrc(item),
            alt: captions[item.id] || item.category + "\u306E\u5199\u771F " + (index + 1),
            onError: () => setError(true)
          }
        ),
        /* @__PURE__ */ React.createElement("figcaption", { "aria-live": "polite" }, item.category, "\u3000", index + 1, " / ", items.length)
      ),
      /* @__PURE__ */ React.createElement("button", { className: "prev", "aria-label": "\u524D\u306E\u5199\u771F", onClick: () => step(-1) }, /* @__PURE__ */ React.createElement(Icon, { name: "arrow" })),
      /* @__PURE__ */ React.createElement("button", { className: "next", "aria-label": "\u6B21\u306E\u5199\u771F", onClick: () => step(1) }, /* @__PURE__ */ React.createElement(Icon, { name: "arrow" }))
    );
  }
  function Library() {
    const [album, setAlbum] = (0, import_react4.useState)("");
    const [page, setPage] = (0, import_react4.useState)(0);
    const [size, setSize] = (0, import_react4.useState)(GALLERY_PAGE_SIZES[0]);
    const [index, setIndex] = (0, import_react4.useState)(null);
    const [shuffled, setShuffled] = (0, import_react4.useState)(null);
    const grid = (0, import_react4.useRef)(null);
    const items = (0, import_react4.useMemo)(
      () => (shuffled || photos).filter((it) => !album || it.category === album),
      [album, shuffled]
    );
    const pages2 = Math.ceil(items.length / size);
    const first = page * size;
    function go(n) {
      setPage(n);
      grid.current.focus({ preventScroll: true });
      grid.current.scrollIntoView({ block: "start", behavior: "instant" });
    }
    return /* @__PURE__ */ React.createElement("div", { className: "library" }, /* @__PURE__ */ React.createElement(Heading, { en: "Gallery", ja: "\u5199\u771F\u5E33" }), /* @__PURE__ */ React.createElement("div", { className: "filters", role: "group", "aria-label": "\u5199\u771F\u306E\u30AB\u30C6\u30B4\u30EA\u30FC" }, ["", ...gallery_manifest_default.folderOrder].map((name) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: name,
        "aria-pressed": album === name,
        onClick: () => {
          setAlbum(name);
          setPage(0);
          setShuffled(null);
        }
      },
      name || "\u3059\u3079\u3066"
    ))), /* @__PURE__ */ React.createElement("div", { className: "gallery-tools", ref: grid, tabIndex: -1 }, /* @__PURE__ */ React.createElement("span", { "aria-live": "polite" }, items.length ? first + 1 : 0, " \u2013 ", Math.min(first + size, items.length), " / ", items.length, " \u679A"), /* @__PURE__ */ React.createElement(
      "select",
      {
        "aria-label": "1\u30DA\u30FC\u30B8\u306E\u5199\u771F\u6570",
        value: size,
        onChange: (e) => {
          const next = Number(e.target.value);
          setPage(Math.floor(first / next));
          setSize(next);
        }
      },
      GALLERY_PAGE_SIZES.map((n) => /* @__PURE__ */ React.createElement("option", { key: n, value: n }, n, "\u679A\u305A\u3064"))
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => {
          setShuffled(shuffleArrayInPlace([...photos]));
          setPage(0);
        }
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "shuffle", size: 17 }),
      "\u30B7\u30E3\u30C3\u30D5\u30EB"
    )), /* @__PURE__ */ React.createElement("div", { className: "photos" }, items.slice(first, first + size).map((it, i) => /* @__PURE__ */ React.createElement("button", { key: it.id, onClick: () => setIndex(first + i) }, /* @__PURE__ */ React.createElement(
      "img",
      {
        loading: "lazy",
        src: galleryThumbSrc(it),
        alt: captions[it.id] || it.category + "\u306E\u5199\u771F " + (first + i + 1)
      }
    ), /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, it.category, /* @__PURE__ */ React.createElement(Icon, { name: "external", size: 16 }))))), pages2 > 1 && /* @__PURE__ */ React.createElement("div", { className: "pager" }, /* @__PURE__ */ React.createElement("button", { "aria-label": "\u524D\u306E\u30DA\u30FC\u30B8", disabled: page === 0, onClick: () => go(page - 1) }, /* @__PURE__ */ React.createElement(Icon, { name: "arrow" })), /* @__PURE__ */ React.createElement("select", { "aria-label": "\u30DA\u30FC\u30B8\u3092\u9078\u629E", value: page, onChange: (e) => go(Number(e.target.value)) }, Array.from({ length: pages2 }, (_, i) => /* @__PURE__ */ React.createElement("option", { key: i, value: i }, i + 1, " / ", pages2))), /* @__PURE__ */ React.createElement("button", { "aria-label": "\u6B21\u306E\u30DA\u30FC\u30B8", disabled: page === pages2 - 1, onClick: () => go(page + 1) }, /* @__PURE__ */ React.createElement(Icon, { name: "arrow" }))), index !== null && /* @__PURE__ */ React.createElement(Lightbox, { start: index, items, onClose: () => setIndex(null) }));
  }
  function Exhibition({ deck }) {
    const [library, setLibrary] = (0, import_react4.useState)(false);
    const [preview, setPreview] = (0, import_react4.useState)(null);
    const [index, setIndex] = (0, import_react4.useState)(0);
    const drag = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      const model = deck.current;
      model.focus = setIndex;
      setIndex(model.selected || 0);
      return () => {
        model.focus = () => {
        };
      };
    }, [deck]);
    function rotate(n) {
      const model = deck.current;
      const offset = model.glide || 0;
      model.shift = Math.round(model.shift + offset) + n - offset;
      model.invalidate();
    }
    function start(e) {
      if (e.button !== 0 || !e.isPrimary) return;
      drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, start: deck.current.shift };
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    function move(e) {
      const d = drag.current;
      if (!d || e.pointerId !== d.id) return;
      const dx = d.x - e.clientX;
      if (!deck.current.dragging && Math.abs(dx) < Math.max(6, Math.abs(d.y - e.clientY))) return;
      deck.current.dragging = true;
      deck.current.shift = d.start + dx / Math.min(window.innerWidth * 0.53, 360);
      deck.current.invalidate();
    }
    function end(e) {
      const d = drag.current;
      if (!d || e.pointerId !== d.id) return;
      const model = deck.current;
      if (!model.dragging && e.type === "pointerup" && Math.abs(d.y - e.clientY) < 12) {
        const bounds = document.querySelector(".space").getBoundingClientRect();
        const slide = model.hit(
          2 * (e.clientX - bounds.left) / bounds.width - 1,
          1 - 2 * (e.clientY - bounds.top) / bounds.height
        );
        if (slide != null) setPreview(slide);
      } else if (model.dragging) rotate(0);
      drag.current = null;
      model.dragging = false;
    }
    const current = exhibits[index];
    return /* @__PURE__ */ React.createElement("div", { className: "gallery-stage" }, /* @__PURE__ */ React.createElement(Heading, { en: "Gallery", ja: "\u5199\u771F\u5E33" }), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "gallery-window",
        "aria-hidden": "true",
        onPointerDown: start,
        onPointerMove: move,
        onPointerUp: end,
        onPointerCancel: end
      }
    ), /* @__PURE__ */ React.createElement("div", { className: "gallery-controls" }, /* @__PURE__ */ React.createElement("div", { className: "photo-change" }, /* @__PURE__ */ React.createElement("button", { "aria-label": "\u524D\u306E\u5C55\u793A\u5199\u771F", onClick: () => rotate(-1) }, /* @__PURE__ */ React.createElement(Icon, { name: "arrow" })), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "inspect",
        onClick: () => setPreview(index),
        "aria-label": "\u5199\u771F\u3092\u62E1\u5927\u3000" + (captions[current.id] || current.category)
      },
      /* @__PURE__ */ React.createElement("small", null, String(index + 1).padStart(2, "0"), "\u3000/\u3000", exhibits.length),
      /* @__PURE__ */ React.createElement("span", null, current.category, /* @__PURE__ */ React.createElement(Icon, { name: "external", size: 13 }))
    ), /* @__PURE__ */ React.createElement("button", { "aria-label": "\u6B21\u306E\u5C55\u793A\u5199\u771F", onClick: () => rotate(1) }, /* @__PURE__ */ React.createElement(Icon, { name: "arrow" }))), /* @__PURE__ */ React.createElement("span", { className: "gallery-hint" }, "\u5DE6\u53F3\u306B\u30C9\u30E9\u30C3\u30B0\u3000/\u3000\u30BF\u30C3\u30D7\u3067\u62E1\u5927"), /* @__PURE__ */ React.createElement("button", { className: "outline all-photos", onClick: () => setLibrary(true) }, "\u5199\u771F\u4E00\u89A7\u3000", photos.length, " \u679A", /* @__PURE__ */ React.createElement(Icon, { name: "arrow" }))), preview !== null && /* @__PURE__ */ React.createElement(Lightbox, { items: exhibits, start: preview, onClose: () => setPreview(null) }), library && /* @__PURE__ */ React.createElement(Modal, { className: "collection", label: "\u5199\u771F\u4E00\u89A7", onClose: () => setLibrary(false) }, /* @__PURE__ */ React.createElement(Library, null)));
  }
  function GallerySection({ deck, ready }) {
    return /* @__PURE__ */ React.createElement("section", { id: "gallery", className: "chapter" }, ready ? /* @__PURE__ */ React.createElement(Exhibition, { deck }) : /* @__PURE__ */ React.createElement(Library, null));
  }

  // src/components/GamesSection.jsx
  var patterns = [
    [
      [8, 29],
      [32, 50],
      [45, 22],
      [64, 46],
      [87, 10],
      [74, 67],
      [28, 71],
      [8, 29]
    ],
    [
      [8, 55],
      [33, 22],
      [53, 44],
      [33, 66],
      [8, 55],
      [53, 44],
      [81, 16],
      [87, 58],
      [53, 44]
    ],
    [
      [9, 61],
      [33, 25],
      [48, 52],
      [76, 12],
      [88, 36],
      [48, 52],
      [63, 72]
    ],
    [
      [5, 31],
      [29, 11],
      [48, 55],
      [75, 38],
      [91, 68],
      [48, 55],
      [24, 66],
      [5, 31]
    ],
    [
      [5, 60],
      [25, 64],
      [42, 34],
      [67, 53],
      [88, 10],
      [52, 12],
      [42, 34]
    ],
    [
      [9, 58],
      [29, 41],
      [53, 49],
      [65, 25],
      [84, 19],
      [90, 42],
      [69, 59],
      [53, 49]
    ]
  ];
  function Stars({ points }) {
    return /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 100 80", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement(
      "polyline",
      {
        pathLength: "1",
        points: points.map((p) => p.join(",")).join(" "),
        stroke: "currentColor",
        strokeWidth: ".5",
        fill: "none"
      }
    ), points.map(([x, y], i) => /* @__PURE__ */ React.createElement("circle", { key: i, cx: x, cy: y, r: i % 3 === 1 ? 2 : 1.2, fill: "currentColor" })));
  }
  function GamesSection({ selected, onSelect, ready }) {
    const active = GAMES[selected];
    if (ready)
      return /* @__PURE__ */ React.createElement("section", { id: "games", className: "chapter" }, /* @__PURE__ */ React.createElement(Heading, { en: "Games", ja: "\u3088\u304F\u904A\u3076\u30B2\u30FC\u30E0" }), /* @__PURE__ */ React.createElement("p", null, "\u521D\u5FC3\u8005\u3082\u5927\u6B53\u8FCE\uFF01 VALORANT \u3084 Overwatch \u3082\u904A\u3093\u3067\u307E\u3059\u3002"), /* @__PURE__ */ React.createElement("div", { className: "game-switch", role: "group", "aria-label": "\u30B2\u30FC\u30E0\u3092\u9078\u629E" }, GAMES.map((g, i) => /* @__PURE__ */ React.createElement("button", { key: g.code, "aria-pressed": selected === i, onClick: () => onSelect(i) }, /* @__PURE__ */ React.createElement("span", null, g.name), /* @__PURE__ */ React.createElement("em", null, g.rank)))), /* @__PURE__ */ React.createElement("div", { className: "game-note", "aria-live": "polite" }, /* @__PURE__ */ React.createElement("p", { key: selected }, active.note)));
    return /* @__PURE__ */ React.createElement("section", { id: "games", className: "chapter" }, /* @__PURE__ */ React.createElement(Heading, { en: "Games", ja: "\u3088\u304F\u904A\u3076\u30B2\u30FC\u30E0" }), /* @__PURE__ */ React.createElement("p", null, "\u521D\u5FC3\u8005\u3082\u5927\u6B53\u8FCE\uFF01 VALORANT \u3084 Overwatch \u3082\u904A\u3093\u3067\u307E\u3059\u3002"), /* @__PURE__ */ React.createElement("div", { className: "games" }, GAMES.map((g, i) => /* @__PURE__ */ React.createElement("article", { key: g.code, id: "game-" + g.code, style: { "--tint": g.a1 } }, /* @__PURE__ */ React.createElement(Stars, { points: patterns[i % patterns.length] }), /* @__PURE__ */ React.createElement("small", null, g.tag), /* @__PURE__ */ React.createElement("h3", null, g.name), /* @__PURE__ */ React.createElement("strong", null, g.rank), /* @__PURE__ */ React.createElement("p", null, g.note)))));
  }

  // src/components/DevSection.jsx
  var import_react5 = __toESM(require_react(), 1);
  var CHAT_PRODUCTS = [
    {
      name: "\u304A\u308C\u305F\u3061\u306E\u653E\u8AB2\u5F8C",
      description: "LINE\u30C8\u30FC\u30AF\u306E\u76DB\u308A\u4E0A\u304C\u3063\u305F\u5834\u9762\u3092\u3001\u898B\u51FA\u3057\u4ED8\u304D\u3067\u632F\u308A\u8FD4\u308B\u4F1A\u8A71\u30A2\u30FC\u30AB\u30A4\u30D6\u3002\u8AB0\u304C\u8A71\u3057\u305F\u304B\u3001\u524D\u5F8C\u3067\u4F55\u3092\u8A71\u3057\u305F\u304B\u307E\u3067\u3001LINE\u98A8\u306E\u753B\u9762\u3067\u8AAD\u307F\u8FD4\u305B\u307E\u3059\u3002",
      features: ["\u540D\u5834\u9762\u306E\u30D4\u30C3\u30AF\u30A2\u30C3\u30D7", "\u8A71\u8005\u3054\u3068\u306E\u4F1A\u8A71\u8868\u793A", "\u30AD\u30FC\u30EF\u30FC\u30C9\u691C\u7D22"]
    },
    {
      name: "\u8679\u8272\u6620\u50CF\u795E\u793E",
      description: "\u5171\u6709\u3055\u308C\u305FYouTube\u30FBInstagram\u306E\u52D5\u753B\u304B\u3089\u3001\u6B21\u306B\u89B3\u308B\u4E00\u672C\u3092\u5F15\u304F\u52D5\u753B\u304A\u307F\u304F\u3058\u3002\u30B5\u30A4\u30B1\u30C7\u30EA\u30C3\u30AF\u306A\u795E\u793E\u3092\u30E2\u30C1\u30FC\u30D5\u306B\u3001\u52D5\u753B\u3068\u306E\u5076\u7136\u306E\u51FA\u4F1A\u3044\u3092\u697D\u3057\u3081\u307E\u3059\u3002",
      features: ["\u30E9\u30F3\u30C0\u30E0\u62BD\u9078", "\u6295\u7A3F\u8005\u30FB\u30B5\u30FC\u30D3\u30B9\u5225", "\u4E00\u5DE1\u307E\u3067\u91CD\u8907\u56DE\u907F"]
    }
  ];
  function Film({ description }) {
    return /* @__PURE__ */ React.createElement(
      "video",
      {
        className: "product-showcase-video",
        controls: true,
        playsInline: true,
        preload: "none",
        poster: "/assets/showcase/chat-products/cover.jpg",
        "aria-label": "\u4F1A\u8A71\u30A2\u30FC\u30AB\u30A4\u30D6\u3068\u52D5\u753B\u304A\u307F\u304F\u3058\u306E\u7D39\u4ECB\u6620\u50CF\u300140\u79D2",
        "aria-describedby": description
      },
      /* @__PURE__ */ React.createElement("source", { src: "/assets/showcase/chat-products/product-showcase.mp4", type: "video/mp4" }),
      "\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F\u7D39\u4ECB\u6620\u50CF\u3092\u518D\u751F\u3067\u304D\u307E\u305B\u3093\u3002"
    );
  }
  function ChatProductsShowcase() {
    return /* @__PURE__ */ React.createElement("article", { className: "product-showcase reveal", "aria-labelledby": "chat-products-title" }, /* @__PURE__ */ React.createElement("div", { className: "product-showcase-meta" }, /* @__PURE__ */ React.createElement("span", null, "PLAN + DESIGN + DEV"), /* @__PURE__ */ React.createElement("span", null, "2026 / WEB APPLICATIONS")), /* @__PURE__ */ React.createElement("h3", { id: "chat-products-title" }, "\u4F1A\u8A71\u3092\u3001\u601D\u3044\u51FA\u306B\u3002\u5171\u6709\u3092\u3001\u767A\u898B\u306B\u3002"), /* @__PURE__ */ React.createElement("p", { className: "product-showcase-intro" }, "\u65E5\u3005\u306E\u30C8\u30FC\u30AF\u3068\u5171\u6709\u30EA\u30F3\u30AF\u3092\u3001\u3082\u3046\u4E00\u5EA6\u697D\u3057\u3081\u308B\u4F53\u9A13\u3078\u3002\u4F1A\u8A71\u30A2\u30FC\u30AB\u30A4\u30D6\u3068\u52D5\u753B\u304A\u307F\u304F\u3058\u30012\u3064\u306EWeb\u30A2\u30D7\u30EA\u306E\u5236\u4F5C\u4E8B\u4F8B\u3067\u3059\u3002"), /* @__PURE__ */ React.createElement(Film, { description: "chat-products-description" }), /* @__PURE__ */ React.createElement("div", { className: "product-showcase-products", id: "chat-products-description" }, CHAT_PRODUCTS.map((product) => /* @__PURE__ */ React.createElement("div", { className: "product-showcase-product", key: product.name }, /* @__PURE__ */ React.createElement("h4", null, product.name), /* @__PURE__ */ React.createElement("p", null, product.description), /* @__PURE__ */ React.createElement("ul", { "aria-label": `${product.name}\u306E\u6A5F\u80FD` }, product.features.map((feature) => /* @__PURE__ */ React.createElement("li", { key: feature }, feature)))))), /* @__PURE__ */ React.createElement("p", { className: "product-showcase-note" }, "\u30B9\u30DE\u30FC\u30C8\u30D5\u30A9\u30F3\u5BFE\u5FDC\u30FB\u5408\u8A00\u8449\u306B\u3088\u308B\u95B2\u89A7\u3002\u7D39\u4ECB\u6620\u50CF\u306E\u4F1A\u8A71\u30FB\u4EBA\u7269\u30FB\u52D5\u753B\u306F\u3059\u3079\u3066\u67B6\u7A7A\u306E\u30B5\u30F3\u30D7\u30EB\u3067\u3059\u3002"));
  }
  function Portfolio() {
    return /* @__PURE__ */ React.createElement("div", { className: "portfolio" }, /* @__PURE__ */ React.createElement(Heading, { en: "Works", ja: "\u500B\u4EBA\u958B\u767A" }), /* @__PURE__ */ React.createElement(ChatProductsShowcase, null), /* @__PURE__ */ React.createElement("div", { className: "projects" }, PROJECTS.map((p) => /* @__PURE__ */ React.createElement("a", { key: p.name, href: p.url, target: "_blank", rel: "noopener noreferrer" }, /* @__PURE__ */ React.createElement("small", null, p.year, "\u3000/\u3000", p.role), /* @__PURE__ */ React.createElement("h3", null, p.name, /* @__PURE__ */ React.createElement(Icon, { name: "external", size: 22 })), /* @__PURE__ */ React.createElement("p", null, p.desc), /* @__PURE__ */ React.createElement("ul", null, p.features.map((f) => /* @__PURE__ */ React.createElement("li", { key: f }, f)))))));
  }
  function DevSection({ ready, reel, setReel }) {
    const [open, setOpen] = (0, import_react5.useState)(false);
    return /* @__PURE__ */ React.createElement("section", { id: "dev", className: "chapter" }, ready ? /* @__PURE__ */ React.createElement("div", { className: "work-index" }, /* @__PURE__ */ React.createElement(Heading, { en: "Works", ja: "\u500B\u4EBA\u958B\u767A" }), /* @__PURE__ */ React.createElement("button", { className: "showreel", onClick: () => setReel(true), "aria-haspopup": "dialog" }, /* @__PURE__ */ React.createElement("span", { className: "play-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "play", size: 25 })), /* @__PURE__ */ React.createElement("span", null, "\u304A\u308C\u305F\u3061\u306E\u653E\u8AB2\u5F8C\u30FB\u8679\u8272\u6620\u50CF\u795E\u793E", /* @__PURE__ */ React.createElement("small", null, "\u7D39\u4ECB\u6620\u50CF\u3092\u898B\u308B\u3000/\u300000:40"))), PROJECTS.map((p) => /* @__PURE__ */ React.createElement("a", { className: "work-link", key: p.name, target: "_blank", rel: "noopener noreferrer", href: p.url }, p.name, /* @__PURE__ */ React.createElement(Icon, { name: "external", size: 17 }))), /* @__PURE__ */ React.createElement("button", { className: "outline", onClick: () => setOpen(true), "aria-haspopup": "dialog" }, "\u3059\u3079\u3066\u306E\u4F5C\u54C1\u3092\u898B\u308B", /* @__PURE__ */ React.createElement(Icon, { name: "arrow" })), reel && /* @__PURE__ */ React.createElement(Modal, { className: "screening", label: "\u4F5C\u54C1\u306E\u7D39\u4ECB\u6620\u50CF", onClose: () => setReel(false) }, /* @__PURE__ */ React.createElement("h3", null, "\u304A\u308C\u305F\u3061\u306E\u653E\u8AB2\u5F8C\u30FB\u8679\u8272\u6620\u50CF\u795E\u793E"), /* @__PURE__ */ React.createElement(Film, { description: "film-info" }), /* @__PURE__ */ React.createElement("p", { id: "film-info" }, "\u7D39\u4ECB\u6620\u50CF\u306E\u4F1A\u8A71\u30FB\u4EBA\u7269\u30FB\u52D5\u753B\u306F\u3059\u3079\u3066\u67B6\u7A7A\u306E\u30B5\u30F3\u30D7\u30EB\u3067\u3059\u3002")), open && /* @__PURE__ */ React.createElement(Modal, { className: "collection", label: "\u500B\u4EBA\u958B\u767A", onClose: () => setOpen(false) }, /* @__PURE__ */ React.createElement(Portfolio, null))) : /* @__PURE__ */ React.createElement(Portfolio, null));
  }

  // src/components/DetailedProfile.jsx
  var import_react6 = __toESM(require_react(), 1);
  var INCOME = [
    { year: "1\u5E74\u76EE", value: 200 },
    { year: "2\u5E74\u76EE", value: 200 },
    { year: "3\u5E74\u76EE", value: 350 },
    { year: "4\u5E74\u76EE", value: 400 },
    { year: "5\u5E74\u76EE", value: 500 },
    { year: "6\u5E74\u76EE", value: 600 },
    { year: "7\u5E74\u76EE", value: 650, note: "\u73FE\u5728" },
    { year: "8\u5E74\u76EE", value: 800, note: "\u30EA\u30FC\u30C0\u30FC", projected: true },
    { year: "9\u301C10\u5E74\u76EE", value: 950, note: "\u30DE\u30CD\u30FC\u30B8\u30E3\u30FC", projected: true }
  ];
  var CAREER = [
    ["1\u301C2\u5E74\u76EE", "LoL\u3067\u77E5\u308A\u5408\u3063\u305F\u65B9\u306E\u4F1A\u793E"],
    ["3\u5E74\u76EE", "\u8EE2\u8077\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8 / FE"],
    ["4\u301C6\u5E74\u76EE", "QA\u30D9\u30F3\u30C0\u30FC"],
    ["7\u5E74\u76EE\u301C\u73FE\u5728", "\u4E8B\u696D\u4F1A\u793E / QA"]
  ];
  function IncomeChart() {
    const x = (i) => 66 + i * 94;
    const y = (value) => 308 - value * 0.25;
    const points = INCOME.map((item, i) => `${x(i)},${y(item.value)}`);
    return /* @__PURE__ */ React.createElement("figure", { className: "detail-income" }, /* @__PURE__ */ React.createElement("div", { className: "detail-chart-heading" }, /* @__PURE__ */ React.createElement("h3", null, "\u5E74\u53CE\u306E\u63A8\u79FB"), /* @__PURE__ */ React.createElement("span", null, "\u5358\u4F4D\uFF1A\u4E07\u5186")), /* @__PURE__ */ React.createElement("p", { className: "detail-chart-legend" }, /* @__PURE__ */ React.createElement("span", null, "\u2500 \u5B9F\u7E3E"), /* @__PURE__ */ React.createElement("span", null, "\u2504 \u6607\u9032\u6642\u306E\u898B\u8FBC\u307F")), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "detail-chart-scroll",
        role: "region",
        "aria-label": "\u5E74\u53CE\u63A8\u79FB\u30B0\u30E9\u30D5\u3002\u6A2A\u306B\u30B9\u30AF\u30ED\u30FC\u30EB\u3067\u304D\u307E\u3059",
        tabIndex: 0
      },
      /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 900 380", role: "img", "aria-labelledby": "income-title income-description" }, /* @__PURE__ */ React.createElement("title", { id: "income-title" }, "\u5E74\u53CE\u63A8\u79FB\uFF1A\u73FE\u5728650\u4E07\u5186"), /* @__PURE__ */ React.createElement("desc", { id: "income-description" }, INCOME.map(
        (item) => `${item.year} ${item.value}\u4E07\u5186${item.projected ? "\uFF08\u6607\u9032\u6642\u306E\u898B\u8FBC\u307F\uFF09" : ""}`
      ).join("\u3001")), [200, 400, 600, 800, 1e3].map((value) => /* @__PURE__ */ React.createElement("g", { key: value }, /* @__PURE__ */ React.createElement("line", { x1: "48", x2: "855", y1: y(value), y2: y(value), className: "detail-gridline" }), /* @__PURE__ */ React.createElement("text", { x: "36", y: y(value) + 4, textAnchor: "end", className: "detail-axis" }, value))), /* @__PURE__ */ React.createElement("polyline", { points: points.slice(0, 7).join(" "), className: "detail-income-line" }), /* @__PURE__ */ React.createElement("polyline", { points: points.slice(6).join(" "), className: "detail-income-line projected" }), INCOME.map((item, i) => /* @__PURE__ */ React.createElement("g", { key: item.year }, i === 6 && /* @__PURE__ */ React.createElement("circle", { cx: x(i), cy: y(item.value), r: "11", className: "detail-current-ring" }), /* @__PURE__ */ React.createElement(
        "circle",
        {
          cx: x(i),
          cy: y(item.value),
          r: "5",
          className: item.projected ? "detail-dot projected" : "detail-dot"
        }
      ), /* @__PURE__ */ React.createElement("text", { x: x(i), y: y(item.value) - 17, textAnchor: "middle", className: "detail-value" }, item.value, "\u4E07"), item.note && /* @__PURE__ */ React.createElement("text", { x: x(i), y: y(item.value) + 25, textAnchor: "middle", className: "detail-axis" }, item.note), /* @__PURE__ */ React.createElement("text", { x: x(i), y: "342", textAnchor: "middle", className: "detail-axis" }, item.year))))
    ), /* @__PURE__ */ React.createElement("figcaption", null, "7\u5E74\u76EE\u307E\u3067\u304C\u5B9F\u7E3E\u3067\u3059\u30028\u5E74\u76EE\u4EE5\u964D\u306E800\u4E07\u5186\u30FB950\u4E07\u5186\u306F\u3001\u6607\u9032\u3057\u305F\u5834\u5408\u306E\u898B\u8FBC\u307F\u3067\u3059\u3002"));
  }
  function DetailedProfile() {
    const [open, setOpen] = (0, import_react6.useState)(false);
    return /* @__PURE__ */ React.createElement("section", { id: "profile-details", className: "detailed-profile", "aria-label": "\u8A73\u3057\u3044\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "detail-profile-toggle",
        "aria-expanded": open,
        "aria-controls": "profile-details-panel",
        onClick: () => setOpen((value) => !value)
      },
      /* @__PURE__ */ React.createElement("span", null, open ? "\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u3092\u9589\u3058\u308B" : "\u8A73\u3057\u3044\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u3092\u898B\u308B"),
      /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, open ? "\u2212" : "\uFF0B")
    ), /* @__PURE__ */ React.createElement("div", { id: "profile-details-panel", hidden: !open }, open && /* @__PURE__ */ React.createElement(Modal, { className: "profile-modal", label: "\u8A73\u3057\u3044\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB", onClose: () => setOpen(false) }, /* @__PURE__ */ React.createElement("div", { className: "detail-profile-content" }, /* @__PURE__ */ React.createElement("div", { className: "detail-background-grid" }, /* @__PURE__ */ React.createElement("article", { className: "detail-background-card" }, /* @__PURE__ */ React.createElement("span", { className: "detail-kicker" }, "EDUCATION"), /* @__PURE__ */ React.createElement("h3", null, "\u5B66\u6B74"), /* @__PURE__ */ React.createElement("p", { className: "detail-education" }, "MARCH\u5352"), /* @__PURE__ */ React.createElement("p", null, "\u7D4C\u6E08\u5B66\u90E8")), /* @__PURE__ */ React.createElement("article", { className: "detail-background-card" }, /* @__PURE__ */ React.createElement("span", { className: "detail-kicker" }, "CAREER"), /* @__PURE__ */ React.createElement("h3", null, "\u8077\u6B74"), /* @__PURE__ */ React.createElement("ol", { className: "detail-career-list" }, CAREER.map(([period, workplace]) => /* @__PURE__ */ React.createElement("li", { key: period }, /* @__PURE__ */ React.createElement("span", null, period), /* @__PURE__ */ React.createElement("strong", null, workplace)))))), /* @__PURE__ */ React.createElement(IncomeChart, null)))));
  }

  // src/components/CareerSection.jsx
  function CareerSection() {
    return /* @__PURE__ */ React.createElement("section", { id: "career", className: "chapter" }, /* @__PURE__ */ React.createElement(Heading, { en: "Career", ja: "\u30B3\u30FC\u30C1\u6B74" }), /* @__PURE__ */ React.createElement("div", { className: "career" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "eyebrow" }, "ESPORTS COACH"), /* @__PURE__ */ React.createElement("h3", null, "SCARZ"), /* @__PURE__ */ React.createElement("p", null, "League of Legends\u3000/\u3000Wild Rift")), /* @__PURE__ */ React.createElement("ol", null, COACH_TIMELINE.map((t) => /* @__PURE__ */ React.createElement("li", { key: t.title }, /* @__PURE__ */ React.createElement(Icon, { name: "star", size: 18 }), /* @__PURE__ */ React.createElement("h3", null, t.title), t.desc && /* @__PURE__ */ React.createElement("p", null, t.desc))))), /* @__PURE__ */ React.createElement(DetailedProfile, null));
  }

  // src/components/Contact.jsx
  function Contact() {
    return /* @__PURE__ */ React.createElement("section", { id: "contact" }, /* @__PURE__ */ React.createElement(Icon, { name: "brand", size: 62 }), /* @__PURE__ */ React.createElement("h2", null, "See you in VRChat"), /* @__PURE__ */ React.createElement("p", null, "\u30EF\u30FC\u30EB\u30C9\u5DE1\u308A\u3082\u3001\u5BFE\u6226\u30B2\u30FC\u30E0\u3082\u3002", /* @__PURE__ */ React.createElement("br", null), "\u8DA3\u5473\u304C\u5408\u3044\u305D\u3046\u306A\u3089\u3001\u305C\u3072\u4E00\u7DD2\u306B\u904A\u3073\u307E\u3057\u3087\u3046\uFF01"), /* @__PURE__ */ React.createElement(Socials, { full: true }), /* @__PURE__ */ React.createElement("small", null, "X\u3067\u76F8\u4E92\u30D5\u30A9\u30ED\u30FC\u306E\u65B9\u306F\u30D5\u30EC\u30F3\u30C9\u7533\u8ACB\u6B53\u8FCE\u3067\u3059\u3002"), /* @__PURE__ */ React.createElement("footer", null, "\xA9 2026 Konny", /* @__PURE__ */ React.createElement("a", { href: "#hero" }, "Back to top ", /* @__PURE__ */ React.createElement(Icon, { name: "arrow", size: 16 }))));
  }

  // src/components/CommandPalette.jsx
  var import_react7 = __toESM(require_react(), 1);
  var pages = ["\u30C8\u30C3\u30D7", "\u81EA\u5DF1\u7D39\u4ECB\u30FB\u8DA3\u5473", "\u5199\u771F\u5E33", "\u30B2\u30FC\u30E0", "\u5236\u4F5C\u7269", "\u30B3\u30FC\u30C1\u6B74", "\u9023\u7D61\u5148\u30FBDiscord"];
  var choices = [
    ...NAV.map((n, i) => ({ label: n.label + "\u3000" + pages[i], id: n.id })),
    ...HOBBIES.map((h) => ({
      label: h.label,
      keyword: h.title + " " + h.body,
      id: "interests",
      hobby: h.id
    })),
    ...GAMES.map((g) => ({
      label: g.name + "\u3000" + g.rank,
      keyword: [g.code, g.alias].filter(Boolean).join(" "),
      code: g.code.toLowerCase(),
      id: "game-" + g.code
    })),
    ...PROJECTS.map((p) => ({ label: p.name, url: p.url })),
    { label: "\u304A\u308C\u305F\u3061\u306E\u653E\u8AB2\u5F8C\u30FB\u8679\u8272\u6620\u50CF\u795E\u793E", id: "dev" },
    { label: "\u8A73\u3057\u3044\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB", id: "profile-details" },
    { label: "VRChat\u3000" + PROFILE.vrcId, url: PROFILE.vrcUrl },
    { label: "X\u3000@" + PROFILE.twitter, url: "https://x.com/" + PROFILE.twitter, keyword: "Twitter" },
    { label: "Discord\u3000" + PROFILE.discord, id: "contact" }
  ];
  function CommandPalette({ onClose, setHobby, jump }) {
    const [query, setQuery] = (0, import_react7.useState)("");
    const [selected, setSelected] = (0, import_react7.useState)(0);
    const input = (0, import_react7.useRef)(null);
    const list = (0, import_react7.useRef)(null);
    const term = query.trim().toLowerCase();
    const items = choices.filter((x) => (x.label + " " + (x.keyword || "")).toLowerCase().includes(term)).sort((a, b) => Number(b.code === term) - Number(a.code === term));
    (0, import_react7.useEffect)(() => {
      input.current.focus();
    }, []);
    (0, import_react7.useEffect)(() => {
      list.current.children[selected]?.scrollIntoView({ block: "nearest", behavior: "instant" });
    }, [selected, query]);
    function onKey(e) {
      if (e.target !== input.current || e.nativeEvent.isComposing) return;
      if (e.key === "Enter") {
        e.preventDefault();
        list.current.children[selected]?.click();
      }
      if (items.length && ["ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        setSelected((s) => (s + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length);
      }
    }
    return /* @__PURE__ */ React.createElement(Modal, { className: "search", label: "\u30B5\u30A4\u30C8\u5185\u691C\u7D22", onClose, onKeyDown: onKey }, /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement(Icon, { name: "search" }), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "search",
        ref: input,
        "aria-label": "\u691C\u7D22",
        value: query,
        "aria-controls": "search-links",
        onChange: (e) => {
          setSelected(0);
          setQuery(e.target.value);
        },
        placeholder: "\u8DA3\u5473\u3001\u30B2\u30FC\u30E0\u3001\u5236\u4F5C\u7269\u3092\u691C\u7D22"
      }
    )), /* @__PURE__ */ React.createElement("div", { id: "search-links", ref: list }, items.map((x, i) => /* @__PURE__ */ React.createElement(
      "a",
      {
        key: x.label,
        href: x.url || "#" + x.id,
        target: x.url ? "_blank" : void 0,
        rel: "noopener noreferrer",
        onFocus: () => setSelected(i),
        className: selected === i ? "selected" : "",
        onClick: (event) => {
          if (x.id && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
            event.preventDefault();
            if (location.hash !== "#" + x.id) history.pushState(null, "", "#" + x.id);
            requestAnimationFrame(() => jump(x.id));
          }
          if (x.hobby) setHobby(x.hobby);
          onClose();
        }
      },
      x.label,
      /* @__PURE__ */ React.createElement(Icon, { name: x.url ? "external" : "arrow", size: 16 })
    ))), !items.length && /* @__PURE__ */ React.createElement("p", { role: "status" }, "\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5225\u306E\u8A00\u8449\u3067\u691C\u7D22\u3057\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002"));
  }

  // src/hooks/useMotion.js
  var import_react8 = __toESM(require_react(), 1);
  var key = "konny.motionPaused";
  var elements = [
    ".heading",
    ".about > *",
    ".hobby-photo",
    ".hobby-content",
    ".photos",
    ".games article",
    ".product-showcase-video",
    ".product-showcase-product",
    ".projects a",
    ".career > div",
    ".career li",
    "#contact > h2",
    "#contact > p",
    "#contact > .socials"
  ].join(",");
  function savedPreference() {
    try {
      return localStorage.getItem(key) === "true";
    } catch {
      return false;
    }
  }
  function useMotion(ready) {
    const [paused, setPaused] = (0, import_react8.useState)(savedPreference);
    const [reduced, setReduced] = (0, import_react8.useState)(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
    (0, import_react8.useEffect)(() => {
      const preference = matchMedia("(prefers-reduced-motion: reduce)");
      const update = () => setReduced(preference.matches);
      preference.addEventListener("change", update);
      return () => preference.removeEventListener("change", update);
    }, []);
    (0, import_react8.useLayoutEffect)(() => {
      const root = document.documentElement;
      root.toggleAttribute("data-paused", paused);
      if (paused || reduced) {
        document.querySelectorAll("#hero,.entered").forEach((el) => el.classList.add("settled"));
      }
      return () => root.removeAttribute("data-paused");
    }, [paused, reduced]);
    (0, import_react8.useEffect)(() => {
      if (ready || paused || reduced) return;
      const hero = document.getElementById("hero");
      const sky = hero.querySelector(".cosmos");
      const orbit = hero.querySelector(".portrait");
      let frame = 0;
      function track(event) {
        if (event.pointerType !== "mouse") return;
        const x = event.clientX / window.innerWidth - 0.5;
        const y = (event.clientY + window.scrollY) / hero.clientHeight - 0.5;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          sky.style.translate = x * 55 + "px " + y * 36 + "px";
          orbit.style.translate = -x * 18 + "px " + -y * 12 + "px";
        });
      }
      function reset() {
        cancelAnimationFrame(frame);
        sky.style.removeProperty("translate");
        orbit.style.removeProperty("translate");
      }
      hero.addEventListener("pointermove", track);
      hero.addEventListener("pointerleave", reset);
      const reveal = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("entered");
            reveal.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -3% 0px" }
      );
      const targets = document.querySelectorAll(elements);
      targets.forEach((el) => reveal.observe(el));
      const games = document.getElementById("games");
      const visibility = new IntersectionObserver((entries) => {
        for (const entry of entries) entry.target.classList.toggle("offscreen", !entry.isIntersecting);
      });
      visibility.observe(hero);
      visibility.observe(games);
      return () => {
        reveal.disconnect();
        visibility.disconnect();
        hero.classList.remove("offscreen");
        games.classList.remove("offscreen");
        hero.removeEventListener("pointermove", track);
        hero.removeEventListener("pointerleave", reset);
        reset();
      };
    }, [ready, paused, reduced]);
    function toggleMotion() {
      try {
        localStorage.setItem(key, String(!paused));
      } catch {
      }
      setPaused(!paused);
    }
    return { paused, reduced, toggleMotion };
  }

  // src/App.jsx
  function App() {
    const [ready, setReady] = (0, import_react9.useState)(false);
    const { paused, reduced, toggleMotion } = useMotion(ready);
    const [game, setGame] = (0, import_react9.useState)(0);
    const deck = (0, import_react9.useRef)({ shift: 0, focus: () => {
    } });
    const [avatar, setAvatar] = (0, import_react9.useState)(0);
    const [reel, setReel] = (0, import_react9.useState)(false);
    const [search, setSearch] = (0, import_react9.useState)(false);
    const [hobby, setHobby] = (0, import_react9.useState)("art");
    function activate(action) {
      if (action === "avatar") setAvatar((index) => (index + 1) % avatars.length);
      if (action === "hobby")
        setHobby((id) => HOBBIES[(HOBBIES.findIndex((h) => h.id === id) + 1) % HOBBIES.length].id);
      if (action === "game") setGame((index) => (index + 1) % GAMES.length);
      if (action === "reel") setReel(true);
    }
    const jump = (0, import_react9.useCallback)(
      (id, behavior = "auto") => {
        if (!id) return;
        const selected = GAMES.findIndex((g) => "game-" + g.code === id);
        if (selected !== -1) setGame(selected);
        let target = id;
        if (ready) {
          if (selected !== -1) target = "games";
          if (id === "interests") target = "hobbies";
          if (id === "profile-details") target = "career";
        }
        const chapter = document.getElementById(target);
        if (!chapter) return;
        if (target === id) {
          chapter.scrollIntoView({ behavior });
          return;
        }
        const control = selected !== -1 ? chapter.querySelectorAll(".game-switch button")[selected] : chapter.querySelector('.filters [aria-pressed="true"], .detail-profile-toggle');
        control?.focus({ preventScroll: true });
        const bottom = Math.max(0, chapter.offsetHeight - window.innerHeight);
        window.scrollTo({ top: window.scrollY + chapter.getBoundingClientRect().top + bottom, behavior });
      },
      [ready]
    );
    (0, import_react9.useEffect)(() => {
      function followHash() {
        jump(location.hash.slice(1));
      }
      jump(location.hash.slice(1), "instant");
      window.addEventListener("hashchange", followHash);
      return () => window.removeEventListener("hashchange", followHash);
    }, [jump]);
    (0, import_react9.useEffect)(() => {
      function key2(e) {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          if (!document.querySelector("dialog[open]:not(.search)")) setSearch((v) => !v);
        }
      }
      window.addEventListener("keydown", key2);
      return () => window.removeEventListener("keydown", key2);
    }, []);
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Nav, { ready, onOpenCmd: () => setSearch(true), paused, toggleMotion }), /* @__PURE__ */ React.createElement(
      Space,
      {
        options: {
          files: avatars.map((a) => "/assets/" + a[1]),
          avatar,
          game,
          deck,
          exhibits,
          activate,
          hobbyIndex: HOBBIES.findIndex((h) => h.id === hobby),
          paused: paused || reduced
        },
        setReady
      }
    ), /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement(Hero, { index: avatar, setIndex: setAvatar }), /* @__PURE__ */ React.createElement(HobbiesSection, { active: hobby, setActive: setHobby }), /* @__PURE__ */ React.createElement(GallerySection, { deck, ready }), /* @__PURE__ */ React.createElement(GamesSection, { selected: game, onSelect: setGame, ready }), /* @__PURE__ */ React.createElement(DevSection, { ready, reel, setReel }), /* @__PURE__ */ React.createElement(CareerSection, null), /* @__PURE__ */ React.createElement(Contact, null)), search && /* @__PURE__ */ React.createElement(CommandPalette, { onClose: () => setSearch(false), setHobby, jump }));
  }

  // src/bundle-entry.jsx
  ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
})();
