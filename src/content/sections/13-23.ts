import { LIGHT_LAYER, sectionArt } from "../art";
import type { Section } from "../types";

// Verbatim couplets from text/chapters/13.json, section 13.23.
const art = sectionArt("13.23");

export const section: Section = {
  id: "13.23",
  chapter: { id: "13", title: "پادشاهی کی‌کاووس و رفتن او به مازندران" },
  title: "بخشیدن کاووس مازندران را به اولاد",
  couplets: [
    ["تهمتن چنین گفت با شهریار", "که هرگونه‌ای مردم آید به کار"],
    ["مرا این هنرها ز اولاد خاست", "که بر هر سویی راه بنمود راست"],
    ["به مازندران دارد اکنون امید", "چنین دادمش راستی را نوید"],
    ["کنون خلعت شاه باید نخست", "یکی عهد و مهری بروبر درست"],
    ["که تا زنده باشد به مازندران", "پرستش کنندش همه مهتران"],
    ["چو بشنید گفتار خسرو پرست", "به بر زد جهاندار بیدار دست"],
    ["سپرد آن زمان تخت شاهی بدوی", "وزانجا سوی پارس بنهاد روی"],
  ],
  scenes: [
    {
      image: art("00-khelat"),
      focus: [0.519, 0.659],
      sound: "threshold",
      alt: "خلعت سبز و جام سرخ در کنار چراغ تالار مازندران",
      couplets: [],
    },
    {
      image: art("01-vadeh"),
      focus: [0.504, 0.501],
      sound: "court",
      alt: "رستم در حضور کاووس از راهنمایی اولاد و وعدهٔ خود می‌گوید",
      couplets: [1, 2, 3],
    },
    {
      image: art("02-peyman"),
      focus: [0.501, 0.561],
      sound: "contemplative",
      alt: "خلعت اولاد بر سینی در میان رستم و کاووس",
      couplets: [4, 5],
    },
    {
      image: art("03-takht"),
      focus: [0.451, 0.741],
      sound: {"like": "court", "cues": [{"couplet": 7, "sound": "gong"}]},
      alt: "اولاد بر تخت مازندران نشسته و کاووس رو به راه پارس دارد",
      couplets: [6, 7],
    },
  ],
  lightLayer: LIGHT_LAYER,
};
