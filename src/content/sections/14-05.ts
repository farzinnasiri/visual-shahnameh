import { LIGHT_LAYER, sectionArt } from "../art";
import type { Section } from "../types";

// Verbatim couplets from text/chapters/14.json, section 14.05.
const art = sectionArt("14.05");

export const section: Section = {
  id: "14.05",
  chapter: { id: "14", title: "رزم کاووس با شاه هاماوران" },
  title: "آمدن تورانیان و تازیان به ایران",
  couplets: [
    ["چو بسته شد آن شاه دیهیم‌جوی", "سپاهش به ایران نهادند روی"],
    ["پراگنده شد در جهان آگهی", "که گم شد ز پالیز سرو سهی"],
    ["چو بر تخت زرین ندیدند شاه", "بجستن گرفتند هر کس کلاه"],
    ["ز ترکان و از دشت نیزه‌وران", "ز هر سو بیامد سپاهی گران"],
    ["گران لشکری ساخت افراسیاب", "برآمد سر از خورد و آرام و خواب"],
    ["از ایران برآمد ز هر سو خروش", "شد آرام گیتی پر از جنگ‌وجوش"],
    ["برآشفت افراسیاب آن زمان", "برآویخت با لشکر تازیان"],
    ["به جنگ اندرون بود لشکر سه ماه", "بدادند سرها ز بهر کلاه"],
    ["چنین است رسم سرای سپنج", "گهی ناز و نوش و گهی درد و رنج"],
    ["سرانجام نیک و بدش بگذرد", "شکارست مرگش همی بشکرد"],
    ["شکست آمد از ترک بر تازیان", "ز بهر فزونی سرآمد زیان"],
    ["سپاه اندر ایران پراگنده شد", "زن و مرد و کودک همه بنده شد"],
  ],
  scenes: [
    {
      image: art("00-takht-khali"),
      focus: [0.501, 0.548],
      sound: "threshold",
      alt: "تخت زرین ایران خالی است و چراغی در ایوان شبانه می‌سوزد",
      couplets: [],
    },
    {
      image: art("01-bazgasht"),
      focus: [0.523, 0.518],
      sound: {"like": "lament", "cues": [{"couplet": 3, "sound": "hush"}]},
      alt: "سواران ایران با چراغی از گذرگاه شبانه بازمی‌گردند و اسبی بی‌سوار در میان آن‌هاست",
      couplets: [1, 2, 3],
    },
    {
      image: art("02-afrasiyab"),
      focus: [0.567, 0.404],
      sound: {"like": "muster", "rumble": 0.26, "drums": {"pattern": "D.......D...t...", "bpm": 84, "level": 0.33}, "answer": ["santur"], "cues": [{"couplet": 5, "sound": "horn"}]},
      alt: "افراسیاب بر اسب تیره و سپاهیان توران در دره گرد آمده‌اند",
      couplets: [4, 5, 6],
    },
    {
      image: art("03-do-sepah"),
      focus: [0.533, 0.454],
      sound: {"like": "battle", "rumble": 0.38, "drums": {"pattern": "D...D.t.D...D.t.", "bpm": 104, "level": 0.43}, "answer": ["santur"], "cues": [{"couplet": 7, "sound": "strike"}, {"couplet": 9, "sound": "hush"}]},
      alt: "افراسیاب سوار بر اسب در برابر دو سپاه و برق سنان‌ها در میان میدان",
      couplets: [7, 8, 9, 10],
    },
    {
      image: art("04-parakande"),
      focus: [0.501, 0.592],
      sound: "lament",
      alt: "مردم با بقچه‌هایشان از آبادی ایران بیرون می‌روند و سواران می‌نگرند",
      couplets: [11, 12],
    },
  ],
  lightLayer: LIGHT_LAYER,
};
