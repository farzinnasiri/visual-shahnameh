<p align="center">
  <img src="public/favicon.svg" alt="Visual Shahnameh emblem" width="88" height="88">
</p>

<h1 align="center">شاهنامه به روایت تصویر<br>Visual Shahnameh</h1>

<p align="center"><strong>A living, illuminated edition of the world's great Persian epic, one couplet at a time.</strong></p>
<p align="center"><a href="https://shahnameh.world">Read the Shahnameh · شاهنامه بخوانید</a> · <a href="#contribute">Contribute</a> · <a href="CONTRIBUTING.md">Contributor guide</a></p>

<div dir="rtl" align="center">

خرد چشم جانست چون بنگری<br>
تو بی‌چشم شادان جهان نسپری

</div>

![The Shahnameh gateway and Persian reading interface](docs/media/home.jpg)

## Why we are building this

We want every couplet of Ferdowsi's Shahnameh to have a place you can step
inside. Persian miniature painting, Nastaliq poetry and a generative score
turn the book into a journey through light, landscape and story. The ambition
is the complete Shahnameh, made carefully enough that the art
serves the words.

<div dir="rtl">

شاهنامه میراثی برای خواندن و دوباره زیستن است. می‌خواهیم راهی بسازیم تا هر بیت،
با نگارگری و موسیقی، دری به جهان فردوسی باز کند؛ برای فارسی‌زبانان امروز و
نسل‌هایی که هنوز این داستان‌ها را نشنیده‌اند.

</div>

The reader is Persian and right-to-left. Scroll slowly into the paintings, or
move between couplets with the arrow keys and on-screen controls. Your last
reading position stays in your browser. Sound is synthesized locally, and the
site respects reduced-motion preferences. No account is needed.

![A couplet in Nastaliq over an illuminated miniature, with reading controls](docs/media/reader.jpg)

## Inside the paintings

Original generated illustrations follow a Timurid–Safavid miniature direction:
mineral blues, shell gold, stacked landscapes and a luminous centre that opens
into the next scene. Prompts and character sheets live beside the source so
contributors can keep the story visually coherent.

| The opening lamp | Fereydun at the Arvand |
| --- | --- |
| ![A gold and turquoise lamp under a lapis sky](docs/media/lamp.jpg) | ![Fereydun's crossing of the Arvand, in Persian miniature style](docs/media/arvand.jpg) |

<div dir="rtl" align="center">

توانا بود هر که دانا بود<br>
ز دانش دل پیر برنا بود

</div>

## Run locally

Use Node.js **24.22 or newer in the 24 LTS line** and pnpm **12.16.1**, pinned in `package.json`.

```sh
git clone https://github.com/farzinnasiri/visual-shahnameh.git
cd visual-shahnameh
make install
pnpm dev
```

Open `http://localhost:5173`. Optimized AVIF paintings are included, so a
fresh clone can read the completed chapters immediately. To generate or check
new sections, run `pnpm setup`, install Chromium with
`pnpm exec playwright-core install chromium`, and install `ffmpeg`.

```sh
pnpm status             # completed sections, claims and the next section
pnpm check 02.01        # text, paintings, screenshots and the full score
pnpm build              # typecheck and production build
```

## Contribute

Fork the repository, create a branch, and open a pull request to `main`.

> **Codex is required to contribute chapters.** Install the Codex app and sign
> in with your own account for image generation. If you do not have Codex,
> do not use the chapter-building prompt below.

Use this prompt with your coding agent, whether Codex, Claude or Grok.
Codex handles image generation. Replace **X** with the number of chapters
you want to add.

```text
Build the next X chapters of Visual Shahnameh.
Follow AGENTS.md and docs/BUILDER_BRIEF.md.
Follow the README's shared-claim workflow before starting any sections.
Use Codex for image generation, then complete the section checks and reports.
```

See the [contributor guide](CONTRIBUTING.md) for setup and submitting your PR.
UI, accessibility and engine fixes are welcome too.

### Reserve work before starting

[GitHub Issues](https://github.com/farzinnasiri/visual-shahnameh/issues) is the
shared reservation list across contributors and forks. Agents must follow
these steps before generating paintings:

1. Update from the upstream `main` branch and check open claim issues. Choose
   a small, contiguous range of unfinished sections with no active claim.
   Use the section ids from `text/chapters`. The number before the dot is the
   chapter: `09.01` is the first section of chapter 09.
2. Open an issue titled `[Claim] 09.01–09.05`, replacing the example with your
   range. List the exact section IDs in the body. The issue author owns the
   claim; assignment or maintainer approval is not required.
3. Recheck open claims before starting. The earliest open issue takes priority
   if ranges overlap. Close your conflicting claim and choose another range.
4. Link the finished PR to the claim with `Closes #<issue-number>`. Keep the
   issue open while working, post progress if work takes longer, and close it
   to release the range if you stop. A merged PR closes the linked claim.

Large chapters can be split between several non-overlapping claims. Check
claims in the upstream repository, not just your fork. `pnpm status` and
`scripts/next_sections.mjs` currently read local files and local claims only;
they do **not** fetch GitHub reservations. Agents must check Issues separately.
The `work/claims/` locks still coordinate agents sharing one checkout.

## Chapter checklist

As of 2026-12-03, chapters 01–16 are complete, from **01.01, آغاز کتاب** through
**16.55**, the end of داستان سیاوش. Chapter 09 was rebuilt, and chapter 13's Seven
Trials now carry their stage names in their titles. The portrait reader keeps
the painting above its verses; validation is recorded in the
[section reports](reports/).
The app includes **199 of 638 sections** and **10,963 couplets**, with paintings
and generative music.
Next: **17.01, آغاز داستان** in پادشاهی کیخسرو. Unchecked chapters remain to be illustrated and scored.

**Empty headings still to join.** Ten headings in later chapters have no
couplets: `20.07`, `24.03`, `26.07`, `31.01`, `32.01`, `33.01`, `34.05`, `54.36`,
`61.02` and `61.12`. Most are a title that wraps onto a second PDF line, like the
old `07.13`. Don't build them as sections. Before building those chapters,
review each one and join it into the section after it through `joinedHeadings`
in `text/chapter-map.json`, as [text/README.md](text/README.md) describes.

Open any of the 61 chapters below to see its subsections.[^chapters]
Checked items have reader sections; their reports record validation and remaining issues.
The text of each chapter is a file in [text/chapters](text/chapters).
[Markdown](text/shahnameh.md) is the same text for reading.
The [original PDF](text/shahnameh-ferdowsi.pdf) is a reference for checking a line.

<!-- chapter-checklist:start -->
<details>
<summary>✓ 01 · آغاز کتاب (11/11 sections)</summary>

- [x] [01.01 · آغاز کتاب](src/content/sections/01-01.ts)
- [x] [01.02 · گفتار اندر ستایش خرد](src/content/sections/01-02.ts)
- [x] [01.03 · گفتار اندر آفرینش جهان](src/content/sections/01-03.ts)
- [x] [01.04 · گفتار اندر آفرینش مردمان](src/content/sections/01-04.ts)
- [x] [01.05 · گفتار اندر آفرینش آفتاب](src/content/sections/01-05.ts)
- [x] [01.06 · گفتار اندر آفرینش ماه](src/content/sections/01-06.ts)
- [x] [01.07 · گفتار اندر ستایش پیغمبر](src/content/sections/01-07.ts)
- [x] [01.08 · گفتار اندر فراهم آمدن شاهنامه](src/content/sections/01-08.ts)
- [x] [01.09 · داستان دقیقی شاعر](src/content/sections/01-09.ts)
- [x] [01.10 · ستایش انوشه روان امیر منصور](src/content/sections/01-10.ts)
- [x] [01.11 · گفتار اندر ستایش سلطان محمود](src/content/sections/01-11.ts)

</details>

<details>
<summary>✓ 02 · کیومرس (1/1 sections)</summary>

- [x] [02.01 · کیومرس](src/content/sections/02-01.ts)

</details>

<details>
<summary>✓ 03 · هوشنگ (1/1 sections)</summary>

- [x] [03.01 · پادشاهی هوشنگ](src/content/sections/03-01.ts)

</details>

<details>
<summary>✓ 04 · تهمورس (1/1 sections)</summary>

- [x] [04.01 · پادشاهی تهمورس](src/content/sections/04-01.ts)

</details>

<details>
<summary>✓ 05 · جمشید (2/2 sections)</summary>

- [x] [05.01 · پادشاهی جمشید](src/content/sections/05-01.ts)
- [x] [05.02 · داستان مرداس](src/content/sections/05-02.ts)

</details>

<details>
<summary>✓ 06 · ضحاک (6/6 sections)</summary>

- [x] [06.01 · پادشاهی ضحاک](src/content/sections/06-01.ts)
- [x] [06.02 · خواب دیدن ضحاک](src/content/sections/06-02.ts)
- [x] [06.03 · زادن فریدون از مادر](src/content/sections/06-03.ts)
- [x] [06.04 · پژوهش فریدون از فرانک دریاره نژاد](src/content/sections/06-04.ts)
- [x] [06.05 · داستان کاوه آهنگر با ضحاک](src/content/sections/06-05.ts)
- [x] [06.06 · آهنگ جنگ فریدون با ضحاک](src/content/sections/06-06.ts)

</details>

<details>
<summary>✓ 07 · فریدون (17/17 sections)</summary>

- [x] [07.01 · آغاز داستان](src/content/sections/07-01.ts)
- [x] [07.02 · فرستادن فریدون، جندل را به یمن](src/content/sections/07-02.ts)
- [x] [07.03 · پاسخ دادن شاه یمن، جندل را](src/content/sections/07-03.ts)
- [x] [07.04 · رفتن پسران فریدون نزد شاه یمن](src/content/sections/07-04.ts)
- [x] [07.05 · بخش کردن فریدون جهان را بر پسران](src/content/sections/07-05.ts)
- [x] [07.06 · رشک بردن سلم، بر ایرج](src/content/sections/07-06.ts)
- [x] [07.07 · سخن گفتن فریدون با ایرج در باره کردار سلم و تور](src/content/sections/07-07.ts)
- [x] [07.08 · نامه نوشتن فریدون به سلم و تور](src/content/sections/07-08.ts)
- [x] [07.09 · رفتن ایرج با نامه پدر نزد برادران](src/content/sections/07-09.ts)
- [x] [07.10 · کشتن برادران، ایرج را](src/content/sections/07-10.ts)
- [x] [07.11 · آوردن تابوت ایرج به نزد فریدون](src/content/sections/07-11.ts)
- [x] [07.12 · زادن منوچهر از مادر](src/content/sections/07-12.ts)
- [x] [07.14 · آگاه شدن سلم و تور از پادشاهی منوچهر فرستادن پیام به نزد فریدون](src/content/sections/07-14.ts)
- [x] [07.15 · آهنگ رزم منوچهر با سلو و تور](src/content/sections/07-15.ts)
- [x] [07.16 · نبرد منوچهر با سلم و تور](src/content/sections/07-16.ts)
- [x] [07.17 · نامه منوچهر به نزد فریدون](src/content/sections/07-17.ts)
- [x] [07.18 · درگذشتن فریدون](src/content/sections/07-18.ts)

</details>

<details>
<summary>✓ 08 · منوچهر (32/32 sections)</summary>

- [x] [08.01 · پادشاهی منوچهر](src/content/sections/08-01.ts)
- [x] [08.02 · داستان زال و رودابه](src/content/sections/08-02.ts)
- [x] [08.03 · پناه دادن سیمرغ، زال را](src/content/sections/08-03.ts)
- [x] [08.04 · آگاه شدن سام نریمان، از زال](src/content/sections/08-04.ts)
- [x] [08.05 · آگاه شدن منوچهر از کار سام و زال](src/content/sections/08-05.ts)
- [x] [08.06 · رفتن زال به سوی کابل](src/content/sections/08-06.ts)
- [x] [08.07 · دل باختن زال به رودابه](src/content/sections/08-07.ts)
- [x] [08.08 · مهر پیوستن رودابه به زال](src/content/sections/08-08.ts)
- [x] [08.09 · رفتن کنیزکان رودابه به دیدن زال زر](src/content/sections/08-09.ts)
- [x] [08.10 · بازگشتن کنیزکان به نزد رودابه](src/content/sections/08-10.ts)
- [x] [08.11 · رای زدن زال با موبدان در کار رودابه](src/content/sections/08-11.ts)
- [x] [08.12 · نامه زال به نزدیک سام](src/content/sections/08-12.ts)
- [x] [08.13 · رای زدن سام با موبدان در کار زال](src/content/sections/08-13.ts)
- [x] [08.14 · آگاه شدن سیندخت از شیفتگی زال و رودابه](src/content/sections/08-14.ts)
- [x] [08.15 · آگاه شدن مهراب از کار رودابه](src/content/sections/08-15.ts)
- [x] [08.16 · آگاه شدن منوچهر از کار زال](src/content/sections/08-16.ts)
- [x] [08.17 · رسین سام به نزد منوچهر](src/content/sections/08-17.ts)
- [x] [08.18 · رفتن سام به جنگ مهراب](src/content/sections/08-18.ts)
- [x] [08.19 · نامه سام نزد منوچهر شاه](src/content/sections/08-19.ts)
- [x] [08.20 · خشم گرفتن مهراب بر سیندخت](src/content/sections/08-20.ts)
- [x] [08.21 · رفتن سیندخت به نزد سام](src/content/sections/08-21.ts)
- [x] [08.22 · رسیدن زال با نامه سام به نزد منوچهر](src/content/sections/08-22.ts)
- [x] [08.23 · پرسیدن منوچهر، اختر زال را از اخترماران](src/content/sections/08-23.ts)
- [x] [08.24 · آزمودن موبدان، زال را](src/content/sections/08-24.ts)
- [x] [08.25 · هنر نمودن زال در میدان](src/content/sections/08-25.ts)
- [x] [08.26 · پاسخ منوچهر به سام](src/content/sections/08-26.ts)
- [x] [08.27 · رسیدن زال به سام](src/content/sections/08-27.ts)
- [x] [08.28 · گواه گیران رودابه و زال](src/content/sections/08-28.ts)
- [x] [08.29 · رستم](src/content/sections/08-29.ts)
- [x] [08.30 · رستمزاد](src/content/sections/08-30.ts)
- [x] [08.31 · آمدن سام به دیدن رستم](src/content/sections/08-31.ts)
- [x] [08.32 · اندرز کردن منوچهر](src/content/sections/08-32.ts)

</details>

<details>
<summary>✓ 09 · پادشاهی نوذر (12/12 sections)</summary>

- [x] [09.01 · پادشاهی نوذر](src/content/sections/09-01.ts)
- [x] [09.02 · نامه نوشتن نوذر به نزدیک سام](src/content/sections/09-02.ts)
- [x] [09.03 · آگاهی یافتن پشنگ از مرگ منوچهر](src/content/sections/09-03.ts)
- [x] [09.04 · آمدن افراسیاب به ایرانزمین](src/content/sections/09-04.ts)
- [x] [09.05 · رزم نخستین افراسیاب](src/content/sections/09-05.ts)
- [x] [09.06 · دیگر میدان رزم](src/content/sections/09-06.ts)
- [x] [09.07 · گرفتار شدن نوذر بر دست افراسیاب](src/content/sections/09-07.ts)
- [x] [09.08 · نبرد قارو و ویسه، و گریختن ویسه](src/content/sections/09-08.ts)
- [x] [09.09 · لشکر کشی شماساس و خزروان به سیستان](src/content/sections/09-09.ts)
- [x] [09.10 · رسیدن زال به یاری مهراب](src/content/sections/09-10.ts)
- [x] [09.11 · پادشاهی افراسیاب اندر ایرانزمین](src/content/sections/09-11.ts)
- [x] [09.12 · کشتن افراسیاب، اغریث نیک پی را](src/content/sections/09-12.ts)

</details>

<details>
<summary>✓ 10 · پادشاهی زوطهماسپ (1/1 sections)</summary>

- [x] [10.01 · پادشاهی زوتهماسپ](src/content/sections/10-01.ts)

</details>

<details>
<summary>✓ 11 · پادشاهی گرشاسپ (6/6 sections)</summary>

- [x] [11.01 · پادشاهی گرشاسپ](src/content/sections/11-01.ts)
- [x] [11.02 · لشکر کشیدن افراسیاب به ایران](src/content/sections/11-02.ts)
- [x] [11.03 · سخن گفتن زال با رستم و جواب دادن زال را رستم](src/content/sections/11-03.ts)
- [x] [11.04 · گرفتن رستم، رخش را](src/content/sections/11-04.ts)
- [x] [11.05 · لشکر کشیدن زال سوی افراسیاب](src/content/sections/11-05.ts)
- [x] [11.06 · آوردن رستم، کیقباد را از البرز کوه](src/content/sections/11-06.ts)

</details>

<details>
<summary>✓ 12 · کیقباد (4/4 sections)</summary>

- [x] [12.01 · پادشاهی کیقباد](src/content/sections/12-01.ts)
- [x] [12.02 · نخستین نبرد رستم با اسفندیار](src/content/sections/12-02.ts)
- [x] [12.03 · گریختن افراسیاب نزد پدرش، پشنگ](src/content/sections/12-03.ts)
- [x] [12.04 · آشتی خواستن پشنگ از کیقباد](src/content/sections/12-04.ts)

</details>

<details>
<summary>✓ 13 · پادشاهی کی‌کاووس و رفتن او به مازندران (17/17 sections)</summary>

- [x] [13.01 · پادشاهی کاووس، آمدن رامشگری از مازندران نزد کاووس](src/content/sections/13-01.ts)
- [x] [13.02 · پند دادن زال مر کاووس را](src/content/sections/13-02.ts)
- [x] [13.03 · لشکر کشیدن کیکاووس به مازندران](src/content/sections/13-03.ts)
- [x] [13.04 · پیام کاووس به نزد زال](src/content/sections/13-04.ts)
- [x] [13.05 · هفت خوان رستم](src/content/sections/13-05.ts)
- [x] [13.07 · خوان نخست: کشتن رخش، شیر را](src/content/sections/13-07.ts)
- [x] [13.09 · خوان دویم: گذر از بیابان خشک](src/content/sections/13-09.ts)
- [x] [13.11 · خوان سیوم: رزم رستم با اژدها](src/content/sections/13-11.ts)
- [x] [13.13 · خوان چهارم: زن جادو](src/content/sections/13-13.ts)
- [x] [13.15 · خوان پنجم: گرفتار شدن اولاد بر دست رستم](src/content/sections/13-15.ts)
- [x] [13.17 · خوان ششم: رسیدن رستم به نزد کاووس و ایرانیان](src/content/sections/13-17.ts)
- [x] [13.19 · خوان هفتم: رزم رستم با دیو سپید](src/content/sections/13-19.ts)
- [x] [13.20 · نامه کیکاووس به شاه مازندران](src/content/sections/13-20.ts)
- [x] [13.21 · رفتن رستم به نزد شاه مازندران](src/content/sections/13-21.ts)
- [x] [13.22 · نبرد کاووس با شاه مازندران](src/content/sections/13-22.ts)
- [x] [13.23 · بخشیدن کاووس مازندران را به اولاد](src/content/sections/13-23.ts)
- [x] [13.24 · باز آمدن کاووس به شهر ایران و رفتن رستم به سیستان](src/content/sections/13-24.ts)

</details>

<details>
<summary>✓ 14 · رزم کاووس با شاه هاماوران (14/14 sections)</summary>

- [x] [14.01 · گشتن کاووس بر گرد جهان](src/content/sections/14-01.ts)
- [x] [14.02 · رزم کاووس با شاه هاماوران](src/content/sections/14-02.ts)
- [x] [14.03 · بزن خواستن کاووس، سودابه دختر شاه هاماوران را](src/content/sections/14-03.ts)
- [x] [14.04 · به بند افکندن شاه هاماوران، کاووس را](src/content/sections/14-04.ts)
- [x] [14.05 · آمدن تورانیان و تازیان به ایران](src/content/sections/14-05.ts)
- [x] [14.06 · یاری خواستن ایرانیان از رستم](src/content/sections/14-06.ts)
- [x] [14.07 · رزم رستم با سه شاه و گشادن کاووس را از بند](src/content/sections/14-07.ts)
- [x] [14.08 · نامه کاووس به افراسیاب](src/content/sections/14-08.ts)
- [x] [14.09 · آراستن کاووس، جهان را](src/content/sections/14-09.ts)
- [x] [14.10 · پرواز کاووس بر آسمان](src/content/sections/14-10.ts)
- [x] [14.11 · آوردن پهلوانان، کاووس را](src/content/sections/14-11.ts)
- [x] [14.12 · نبرد هفت پهلوان](src/content/sections/14-12.ts)
- [x] [14.13 · آگاه شدن افراسیاب از آمدن پهلوانان ایران به نخچیرگاه](src/content/sections/14-13.ts)
- [x] [14.14 · گریختن افراسیاب از رزمگاه](src/content/sections/14-14.ts)

</details>

<details>
<summary>✓ 15 · سهراب (19/19 sections)</summary>

- [x] [15.01 · داستان رستم و سهراب](src/content/sections/15-01.ts)
- [x] [15.02 · آغاز داستان](src/content/sections/15-02.ts)
- [x] [15.03 · رسیدن رستم به شهر سمنگان](src/content/sections/15-03.ts)
- [x] [15.04 · آمدن تهمینه دخت شاه سمنگان ببالین رستم](src/content/sections/15-04.ts)
- [x] [15.05 · زادن سهراب از مادر](src/content/sections/15-05.ts)
- [x] [15.06 · فرستادن افراسیاب، هومان و بارمان را به نزد سهراب](src/content/sections/15-06.ts)
- [x] [15.07 · آمدن سهراب به ایران و گرفتن دژ سپید را](src/content/sections/15-07.ts)
- [x] [15.08 · رزم سهراب با گرد آفرید](src/content/sections/15-08.ts)
- [x] [15.09 · نامه گژدهم به کیکاووس](src/content/sections/15-09.ts)
- [x] [15.10 · نامه کیکاووس به رستم زال](src/content/sections/15-10.ts)
- [x] [15.11 · خشم گرفتن کاووس بر رستم](src/content/sections/15-11.ts)
- [x] [15.12 · رایزنی در انجمن مهیستان ایران](src/content/sections/15-12.ts)
- [x] [15.13 · لشکر کشیدن کاووس بجنگ سهراب](src/content/sections/15-13.ts)
- [x] [15.14 · کشته شدن ژنده رزم، بر دست رستم](src/content/sections/15-14.ts)
- [x] [15.15 · نشان جستن سهراب از هجیر](src/content/sections/15-15.ts)
- [x] [15.16 · رزم رستم و سهراب](src/content/sections/15-16.ts)
- [x] [15.17 · بازگشتن رستم و سهراب به لشگرگاه](src/content/sections/15-17.ts)
- [x] [15.18 · کشتی گرفتن رستم با سهراب](src/content/sections/15-18.ts)
- [x] [15.19 · کشته شدن سهراب به دست رستم](src/content/sections/15-19.ts)

</details>

<details>
<summary>✓ 16 · داستان سیاوش (55/55 sections)</summary>

- [x] [16.01 · داستان سیاوش](src/content/sections/16-01.ts)
- [x] [16.02 · بردن رستم سیاوش را به سیستان و پروریدن وی را](src/content/sections/16-02.ts)
- [x] [16.03 · باز آمدن سیاوش از زابلستان](src/content/sections/16-03.ts)
- [x] [16.04 · شیفته شدن سودابه بر سیاوش](src/content/sections/16-04.ts)
- [x] [16.05 · رفتن سیاوش به شبستان کاووس](src/content/sections/16-05.ts)
- [x] [16.06 · رفتن سیاوش به شبستان دو دیگر بار](src/content/sections/16-06.ts)
- [x] [16.07 · رفتن سیاوش به شبستان سدیگر بار](src/content/sections/16-07.ts)
- [x] [16.08 · گذشتن سیاوش بر آتش](src/content/sections/16-08.ts)
- [x] [16.09 · تاختن افراسیاب به ایران](src/content/sections/16-09.ts)
- [x] [16.10 · آراستن سیاوش، سپاه خود را](src/content/sections/16-10.ts)
- [x] [16.11 · لشکر کشیدن سیاوس بسوی افراسیاب](src/content/sections/16-11.ts)
- [x] [16.12 · نامه سیاوش به کاووس](src/content/sections/16-12.ts)
- [x] [16.13 · خواب دیدن افراسیاب](src/content/sections/16-13.ts)
- [x] [16.14 · رسیدن گرسیوز به نزد سیاوش](src/content/sections/16-14.ts)
- [x] [16.15 · نامه سیاوش به نزد کاووس و رفتن رستم](src/content/sections/16-15.ts)
- [x] [16.16 · پاسخ نامه کاووس به نزد سیاوش](src/content/sections/16-16.ts)
- [x] [16.17 · رفتن زنگنه شاروان و بردن گروگانان به نزد افراسیاب](src/content/sections/16-17.ts)
- [x] [16.18 · نامه افراسیاب به سیاوش](src/content/sections/16-18.ts)
- [x] [16.19 · نامه سیاوش به کاووس و رفتن به نزد افراسیاب](src/content/sections/16-19.ts)
- [x] [16.20 · هنر نمودن سیاوش پبش افراسیاب](src/content/sections/16-20.ts)
- [x] [16.21 · گفتار پیران با سیاوش](src/content/sections/16-21.ts)
- [x] [16.22 · پیوند کردن سیاوش با افراسیاب](src/content/sections/16-22.ts)
- [x] [16.23 · دادن افراسیاب کشوری را به سیاوش](src/content/sections/16-23.ts)
- [x] [16.24 · صفت کنگ دز سیاوش به ترکستان](src/content/sections/16-24.ts)
- [x] [16.25 · ساختن سیاوش، سیاوشکرد را](src/content/sections/16-25.ts)
- [x] [16.26 · رفتن گرسیوز به نزد سیاوش](src/content/sections/16-26.ts)
- [x] [16.27 · رفتن گرسیوز به نزد سیاوش دیگر بار](src/content/sections/16-27.ts)
- [x] [16.28 · نامه سیاوش به افراسیاب](src/content/sections/16-28.ts)
- [x] [16.29 · خواب دیدن سیاوش](src/content/sections/16-29.ts)
- [x] [16.30 · بهم رسیدن افراسیاب و سیاوش](src/content/sections/16-30.ts)
- [x] [16.31 · کشته شدن سیاوش](src/content/sections/16-31.ts)
- [x] [16.32 · آگاهانیدن پیلسم،پیران ویسه را](src/content/sections/16-32.ts)
- [x] [16.33 · اندر زادن کیخسرو از مادر](src/content/sections/16-33.ts)
- [x] [16.34 · سپردن پیران، کیخسرو را به شبانان](src/content/sections/16-34.ts)
- [x] [16.35 · آگاهی یافتن ایرانیان از کشته شدن سیاوش](src/content/sections/16-35.ts)
- [x] [16.36 · رفتن رستم به نزدکیکاووس و کشتن سودابه را](src/content/sections/16-36.ts)
- [x] [16.37 · لشکر کشیدن ایرانیان به کین سیاوش](src/content/sections/16-37.ts)
- [x] [16.38 · آگاهی یافتن افراسیاب از سپاه ایران](src/content/sections/16-38.ts)
- [x] [16.39 · آگاهی یافتن افراسیاب از کشته شدن سرخه](src/content/sections/16-39.ts)
- [x] [16.40 · پادشاهی رستم در تورانزمین](src/content/sections/16-40.ts)
- [x] [16.41 · بازگشتن رستم به ایران و افراسیاب به توران](src/content/sections/16-41.ts)
- [x] [16.42 · خواب دیدن گودرز، سروش را](src/content/sections/16-42.ts)
- [x] [16.43 · رفتن گیو به ترکستان به جستن شاه کیخسرو](src/content/sections/16-43.ts)
- [x] [16.44 · یافتن گیو، کیخسرو را](src/content/sections/16-44.ts)
- [x] [16.45 · گرفتن کیخسرو، شبرنگ بهزاد را](src/content/sections/16-45.ts)
- [x] [16.46 · آگاه شدن پیران از گریختن کیخسرو و فرنگیس](src/content/sections/16-46.ts)
- [x] [16.47 · رفتن پیران در پی شاه کیخسرو و رزم](src/content/sections/16-47.ts)
- [x] [16.48 · آگاه شدن افراسیاب از گریختن کیخسرو و گیو و فرنگیس](src/content/sections/16-48.ts)
- [x] [16.49 · گفتگوی گیو با باژبان](src/content/sections/16-49.ts)
- [x] [16.50 · رسیدن کیخسرو به ایرانزمین](src/content/sections/16-50.ts)
- [x] [16.51 · رسیدن کیخسرو به نزدیک تخت کاووس کی](src/content/sections/16-51.ts)
- [x] [16.52 · رفتن توس و فریبرز به دژ بهمن](src/content/sections/16-52.ts)
- [x] [16.53 · رفتن کیخسرو و گودرز به دژ بهمن](src/content/sections/16-53.ts)
- [x] [16.54 · باز آمدن کیخسرو به پیروزی](src/content/sections/16-54.ts)
- [x] [16.55 · بر تخت نشاندن کاووس خسرو را](src/content/sections/16-55.ts)

</details>

<details>
<summary>○ 17 · پادشاهی کیخسرو شصت سال بود (0/6 sections)</summary>

- [ ] 17.01 · آغاز داستان
- [ ] 17.02 · آمدن زال و رستم به دیدن کیخسرو
- [ ] 17.03 · گردیدن کیخسرو گرد پادشاهی خود
- [ ] 17.04 · پیمان بستن کیخسرو با کاووس در جنگ افراسیاب
- [ ] 17.05 · شمردن کیخسرو پهلوانانرا و گنج بخشیدن ایشانرا
- [ ] 17.06 · آراستن کیخسرو لشکر خود را

</details>

<details>
<summary>○ 18 · گفتار اندر داستان فرود سیاوش (0/13 sections)</summary>

- [ ] 18.01 · گفتار اندر رزم فرود سیاوشان
- [ ] 18.02 · رزم فرود با ریونیز و کشته شدن ریونیز
- [ ] 18.03 · رزم فرود با زرسپ
- [ ] 18.04 · رزم فرود با توس
- [ ] 18.05 · رزم فرود با گیو
- [ ] 18.06 · رزم فرود با بیژن
- [ ] 18.07 · اندر خواب دیدن جریره مادر فرود
- [ ] 18.08 · رزم فرود با ایرانیان و کشته شدن فرود
- [ ] 18.09 · رزم بیژن با پلاشان
- [ ] 18.10 · نامه کیخسرو به فریبرز کاووس
- [ ] 18.11 · نشستن فریبرز کاووس به جای توس نوذران
- [ ] 18.12 · رفتن گیو و بیژن از پس بهرام
- [ ] 18.13 · گریختن ایرانسپاه از پیران ویسه

</details>

<details>
<summary>○ 19 · داستان کاموس کشانی (0/22 sections)</summary>

- [ ] 19.01 · داستان کاموس کشانی
- [ ] 19.02 · خوار کردن خسرو توس را
- [ ] 19.03 · بخشیدن خسرو گناه توس و ایرانیان را
- [ ] 19.04 · فرستادن خسرو توس را به توران
- [ ] 19.05 · پیغام پیران به لشکر ایران
- [ ] 19.06 · نبرد توس با هومان ویسه
- [ ] 19.07 · پناه گرفتن ایرانیان در کوه هماون
- [ ] 19.08 · تاختن ایرانیان بر تورانیان
- [ ] 19.09 · آگاهی یافتن کیخسرو از کار سپاه
- [ ] 19.10 · اندر خواب دیدن توس نوذر سیاوش را
- [ ] 19.11 · فرستادن افراسیاب خاقان چین و کلموس را به یاری توران
- [ ] 19.12 · آمدن خاقان چین به هماون
- [ ] 19.13 · آگاه شدن توس از آمدن سپاه ایران
- [ ] 19.14 · رفتن خاقان چین به دیدن لشکر ایران
- [ ] 19.15 · رسیدن فریبرز کاووس به کوه هماون
- [ ] 19.16 · رای زدن پیران با خاقان چین
- [ ] 19.17 · رسیدن رستم به نزدیک ایرانیان
- [ ] 19.18 · لشکر آراستن تورانیان و ایرانیان
- [ ] 19.19 · رزم رستم با اشکبوس
- [ ] 19.20 · پرسیدن پیران از آمدن رستم
- [ ] 19.21 · کشته شدن الوای زابلی بر دست کاموس
- [ ] 19.22 · نبرد رستم با کاموس کشانی

</details>

<details>
<summary>○ 20 · داستان خاقان چین (0/13 sections)</summary>

- [ ] 20.01 · خبر یافتن خاقان از کشته شدن کاموس
- [ ] 20.02 · رزم چنگش با رستم
- [ ] 20.03 · فرستادن خاقان هومان را نزد رستم
- [ ] 20.04 · رای زدن پیران با هومان و خاقان
- [ ] 20.05 · سخن گفتن رستم با لشکر خویش
- [ ] 20.06 · لشکر آراستن ایرانیان و تورانیان
- [ ] 20.07 · نبرد رستم با ساوه شاه و و گهارگهانی و کشته شدن هر دو بر دست
- [ ] 20.08 · رستم
- [ ] 20.09 · نامه رستم زال به کیخسرو
- [ ] 20.10 · آگاهی سافتن افراسیاب از کار لشکر
- [ ] 20.11 · رای زدن افراسیاب با بزرگان توران در کار جنگ
- [ ] 20.12 · نامه افراسیاب به پولادوند
- [ ] 20.13 · رزم رستم زال با پولادوند

</details>

<details>
<summary>○ 21 · داستان اکوان دیو (0/4 sections)</summary>

- [ ] 21.01 · آغاز داستان
- [ ] 21.02 · جستن رستم اکوان دیو را
- [ ] 21.03 · انداختن اکوان دیو رستم را به دریا
- [ ] 21.04 · کشته شدن اکوان دیو بر دست رستم

</details>

<details>
<summary>○ 22 · داستان بیژن و منیژه (0/17 sections)</summary>

- [ ] 22.01 · آغاز داستان
- [ ] 22.02 · داد خواهی ارمانیان از خسرو
- [ ] 22.03 · رفتن بیژن به جنگ گرازان
- [ ] 22.04 · بردن منیژه بیژن را بکاخ خود
- [ ] 22.05 · آگاه شدن افراسیاب از کار منیژه و بیژن
- [ ] 22.06 · بازگشتن گرگین به ایران و دروغ گفتن در کار بیژن
- [ ] 22.07 · آوردن گیو، گرگین را به نزد کیخسرو
- [ ] 22.08 · دیدن کیخسرو بیژن را در جام گیتی نما
- [ ] 22.09 · نامه نوشتن کیخسرو به رستم
- [ ] 22.10 · بخشیدن کیخسرو گناه گرگین را بخواهش رستم
- [ ] 22.11 · رفتن رستم زال به توران به آیین بازرگانان
- [ ] 22.12 · آمدن منیژه به نزد رستم
- [ ] 22.13 · آگاهی یافتن بیژن از آمدن رستم
- [ ] 22.14 · رهاندن رستم بیژن را از چاه
- [ ] 22.15 · شبیخون رستم در ایوان افراسیاب
- [ ] 22.16 · آمدن افراسیاب به جنگ رستم
- [ ] 22.17 · باز آمدن رستم به نزد کیخسرو

</details>

<details>
<summary>○ 23 · داستان دوازده رخ (0/24 sections)</summary>

- [ ] 23.01 · آغاز داستان
- [ ] 23.02 · در خواندن افراسیاب سپاه را
- [ ] 23.03 · رسیدن گودرز کشواد با سپاه ایران به نزدیکی ریبد
- [ ] 23.04 · رفتن گیو بویسه کرد بنزدیک پیران
- [ ] 23.05 · لشکر آراستن گودرز و پیران
- [ ] 23.06 · رفتن هومان به جنگ ایرانیان
- [ ] 23.07 · رزم هومان با بیژن
- [ ] 23.08 · نامه فرستادن گودرز بنزدیک کیخسرو
- [ ] 23.09 · پاسخ نامه گودرز از پیش شاه کیخسرو
- [ ] 23.10 · نامه پیران ویسه به گودرز کشواد
- [ ] 23.11 · پاسخ نامه پیران ویسه از گودرز
- [ ] 23.12 · پاسخ افراسیاب به پیران ویسه
- [ ] 23.13 · رسیدن گودرز و پیران بیکدیگر
- [ ] 23.14 · رزم گیو با گروی زره
- [ ] 23.15 · رزم گرازه با سیامک
- [ ] 23.16 · رزم فروهل با زنگنه
- [ ] 23.17 · رزم رهام گودرز با بارمان ویسه
- [ ] 23.18 · رزم بیژن با رویین پیران
- [ ] 23.19 · رزم هجیر با سپهرم
- [ ] 23.20 · رزم زنگنه شاروان با اخواست
- [ ] 23.21 · رزم گرگین میلاد با اندریمان
- [ ] 23.22 · رزم برته با کهرم
- [ ] 23.23 · رزم گودرز کشواد با پیران ویسه و کشته شدن پیران
- [ ] 23.24 · اندر رسیدن بیژن و گستهم بنزدیک کیخسرو

</details>

<details>
<summary>○ 24 · جنگ بزرگ کیخسرو با افراسیاب (0/34 sections)</summary>

- [ ] 24.01 · گفتار اندر ستایش سلطان محمود
- [ ] 24.02 · لشکر آراستن کیخسرو بجنگ افراسیاب
- [ ] 24.03 · آگاهی یافتن افراسیاب از کشته شدن پیران و لشکر آراستن
- [ ] 24.04 · کیخسرو
- [ ] 24.05 · آگاهی یافتن کیخسرو از آمدو افراسیاب و لشکر
- [ ] 24.06 · سخن گفتن پشنگ با افراسیاب
- [ ] 24.07 · پیام افراسیاب بنزد کیخسرو
- [ ] 24.08 · پاسخ فرستادن کیخسرو افراسیاب را
- [ ] 24.09 · رزم کیخسرو با شیده پسر افراسیاب
- [ ] 24.10 · هزیمت شدن افراسیاب
- [ ] 24.11 · فتح نامه نوشتن کیخسرو بکاووس
- [ ] 24.12 · رسیدن افراسیاب به گنگ دژ
- [ ] 24.13 · رفتن کیخسرو از پس افراسیاب و گذشتن بجیحون
- [ ] 24.14 · رزم کردن کیخسرو بار دیگر با افراسیاب
- [ ] 24.15 · پناه گرفتن افراسیاب در گنگ بهشت
- [ ] 24.16 · نامه افراسیاب بنزدیک فغفور چین
- [ ] 24.17 · آمدن کیخسرو بپیش گنگ دژ
- [ ] 24.18 · آمدن جهن با نامه افراسیاب نزد کیخسرو
- [ ] 24.19 · پاسخ دادن کیخسرو جهن را
- [ ] 24.20 · رزم کیخسرو با افراسیاب و گرفته شدن گنگ دژ
- [ ] 24.21 · گریختن افراسیاب از گنگ
- [ ] 24.22 · زینهار دادن خسرو خویشان افراسیاب را
- [ ] 24.23 · نامه کیخسرو بکاووس به نوید پیروزی
- [ ] 24.24 · شبیخون افراسیاب به سپاه ایران
- [ ] 24.25 · گذشتن افراسیاب از آب زره
- [ ] 24.26 · نامه شاه به کاووس
- [ ] 24.27 · رزم کیخسر. با شاه مکران و گذشتن بر آب زره
- [ ] 24.28 · بازگشتن کیخسرو از توران به ایران
- [ ] 24.29 · سپری شدن روزگار کاووس
- [ ] 24.30 · نا امید شدن کیخسرو از پادشاهی
- [ ] 24.31 · پند دادن زال سام کیخسرو را
- [ ] 24.32 · پند دادن کیخسرو ایرانیان را
- [ ] 24.33 · وصیت کردن کیخسرو گودرز را
- [ ] 24.34 · دادن کیخسرو پادشاهی بلهراسپ

</details>

<details>
<summary>○ 25 · پادشاهی لهراسپ (0/2 sections)</summary>

- [ ] 25.01 · پادشاهی لهراسپ
- [ ] 25.02 · داستان کتایون با گشتاسپ

</details>

<details>
<summary>○ 26 · پادشاهی گشتاسپ صد و بیست سال بود (0/16 sections)</summary>

- [ ] 26.01 · بخواب دیدن فردوسی دقیقی را
- [ ] 26.02 · گفتار دقیقی
- [ ] 26.03 · پیدا شدن زردشت و پذیرفتن گشتاسپ دین او
- [ ] 26.04 · نپذیرفتن گشتاسپ باژ ایران ارجاسب را
- [ ] 26.05 · لشکر کشیدن ارجاسب بجنگ گشتاسپ
- [ ] 26.06 · رزم ارجاسب با گشتاسپ
- [ ] 26.07 · کشته شدن اردشیر و شیرو و شیدسپ و گرامی و نیوزار سرداران
- [ ] 26.08 · ایران
- [ ] 26.09 · آگاهی یافتن اسفندیار از کشته شدن زریر
- [ ] 26.10 · اندر بازگشت گشتاسپ به ایرانزمین
- [ ] 26.11 · بند کردن گشتاسپ اسفندیار را
- [ ] 26.12 · اندر تاخت آوردن ارجاسپ به ایرانزمین
- [ ] 26.13 · انجام شدن گفتار دقیقی
- [ ] 26.14 · آمدن لشکر ارجاسپ ببلخ و کشته شدن لهراسپ
- [ ] 26.15 · هزیمت شدن گشتاسپ از ارجاسپ
- [ ] 26.16 · رزم اسفندیار با ارجاسپ و گریختن ارجاسپ

</details>

<details>
<summary>○ 27 · داستان هفتخوان اسفندیار (0/14 sections)</summary>

- [ ] 27.01 · ستایش سلطان محمود
- [ ] 27.02 · آغاز داستان
- [ ] 27.03 · خوان نخست کشتن اسفندیار دو گرگ را
- [ ] 27.04 · خوان دویم کشتن اسفندیار شیران را
- [ ] 27.05 · خوان سیوم کشتن اسفندیار اژدها را
- [ ] 27.06 · خوان چهارم کشتن اسفندیار زن جادو را
- [ ] 27.07 · خوان پنجم کشتن اسفندیار سیمرغ را
- [ ] 27.08 · خوان ششم گذشتن اسفندیار از برف
- [ ] 27.09 · خوان هفتم گذشتن اسفندیار از رود و کشتن گرگسار را
- [ ] 27.10 · رفتن اسفندیار به رویین دژ
- [ ] 27.11 · آمدن خواهران نزد اسفندیار
- [ ] 27.12 · کشتن اسفندیار ارجاسپ را
- [ ] 27.13 · نامه نوشتن اسفندیار بگشتاسپ و پاسخ او
- [ ] 27.14 · بازگشتن اسفندیار نزد گشتاسپ

</details>

<details>
<summary>○ 28 · داستان رستم و اسفندیار (0/22 sections)</summary>

- [ ] 28.01 · داستان رستم و اسفندیار
- [ ] 28.02 · آغاز داستان
- [ ] 28.03 · رفتن اسفندیار به سیستان
- [ ] 28.04 · رفتن بهمن به نزد رستم
- [ ] 28.05 · پاسخ پیام اسفندیار از سوی رستم
- [ ] 28.06 · رسیدن رستم و اسفندیار بیکدیگر
- [ ] 28.07 · نخواندن اسفندیار رستم را به مهمانی
- [ ] 28.08 · نکوهش کردن اسفندیار رستم را
- [ ] 28.09 · پاسخ اسفندیار رستم را
- [ ] 28.10 · ستایش کردن رستم پهلوانی خود را
- [ ] 28.11 · پند دادن زال مر رستم را
- [ ] 28.12 · رزم رستم با اسفندیار
- [ ] 28.13 · کشته شدن پسران اسفندیار بر دست زواره و فرامرز
- [ ] 28.14 · گریختن رستم ببالای کوه
- [ ] 28.15 · زاری اسفندیار بر پسران و فرستادن تابوتشان نزد گرشاسپ
- [ ] 28.16 · رای زدن رستم با خویشان
- [ ] 28.17 · چاره ساختن سیمرغ رستم را
- [ ] 28.18 · باز گشتن رستم به جنگ اسفندیار
- [ ] 28.19 · کشته شدن اسفندیار به دست رستم
- [ ] 28.20 · اندرز کردن اسفندیار رستم را
- [ ] 28.21 · بردن پشوتن تابوت اسفندیار نزد گشتاسپ
- [ ] 28.22 · باز فرستادن رستم بهمن را به ایران

</details>

<details>
<summary>○ 29 · داستان رستم و شغاد (0/5 sections)</summary>

- [ ] 29.01 · آغاز داستان
- [ ] 29.02 · رفتن رستم بکابل از بهر برادرش شغاد
- [ ] 29.03 · کشته شدن رستم در چاه نخچیرگاه
- [ ] 29.04 · آگاهی یافتن زال از کشته شدن رستم و آوردن فرامرز تابوت ایشان را
- [ ] 29.05 · لشکر کشیدن فرامرز بکین رستم و کشتن او شاه کابل را

</details>

<details>
<summary>○ 30 · پادشاهی بهمن اسفندیار صد و دوازده سال بود (0/4 sections)</summary>

- [ ] 30.01 · کین خواهی بهمن از بهر خون اسفندیار
- [ ] 30.02 · در بند انداختن بهمن زال را
- [ ] 30.03 · رزم فرامرز با بهمن و کشته شدن فرامرز
- [ ] 30.04 · رها کردن بهمن زال را و بازگشتن بایران

</details>

<details>
<summary>○ 31 · پادشاهی همای چهرزاد سی و دو سال بود (0/7 sections)</summary>

- [ ] 31.01 · پادشاهی همای چهر آزاد
- [ ] 31.02 · گذاشتن همای پسر خود داراب را در صندوقی بدریای فرات
- [ ] 31.03 · یافتن گازر صندوق و پروردنش داراب را
- [ ] 31.04 · پرسیدن داراب نژاد خود از گازر و جنگ آوردن بارومیان
- [ ] 31.05 · داستان رشنواد و داراب و تاق شکسته
- [ ] 31.06 · رزم داراب با لشکر روم و گریز رومیان
- [ ] 31.07 · شناختن همای پسر را

</details>

<details>
<summary>○ 32 · پادشاهی داراب دوازده سال بود (0/6 sections)</summary>

- [ ] 32.01 · پادشاهی داراب
- [ ] 32.02 · پادشاهی داراب
- [ ] 32.03 · ساختن داراب شهر داراب کرد را
- [ ] 32.04 · رزم داراب با شعیب تازی
- [ ] 32.05 · رزم داراب با فیلقوس و بزنی گرفتن دخترش
- [ ] 32.06 · باز فرستادن داراب دختر فیلقوس را و زادن اسکندر از او

</details>

<details>
<summary>○ 33 · پادشاهی دارای داراب چهارده سال بود (0/9 sections)</summary>

- [ ] 33.01 · پادشاهی دارای داراب
- [ ] 33.02 · پادشاهی دارا پسر داراب
- [ ] 33.03 · یورش اسکندر به ایران
- [ ] 33.04 · رزم نخست اسکندر با دارا
- [ ] 33.05 · رزم دویم اسکندر با دارا
- [ ] 33.06 · رزم سیوم اسکندر با دارا
- [ ] 33.07 · نامه دارا باسکندر به آشتی
- [ ] 33.08 · کشته شدن دارا و اندرز کردن او اسکندر را
- [ ] 33.09 · نامه نوشتن اسکندر نزد بزرگان ایران

</details>

<details>
<summary>○ 34 · پادشاهی اسکندر (0/11 sections)</summary>

- [ ] 34.01 · پادشاهی اسکندر
- [ ] 34.02 · نامه نبشتن اسکندر بزن و دختر دارا
- [ ] 34.03 · پاسخ نامه اسکندر از مادر روشنک
- [ ] 34.04 · لشکر کشیدن اسکندر سوی کید و نامه نوشتن بدو
- [ ] 34.05 · کشته شدن فور بدست اسکندر و نشانیدن اسکندر سورگ را بتخت
- [ ] 34.06 · او
- [ ] 34.07 · لشکر کشیدن اسکندر از جده بسوی مصر
- [ ] 34.08 · پند دادن قیدافه اسکندر را
- [ ] 34.09 · رسیدن اسکندر بدریای خاور
- [ ] 34.10 · رسیدن اسکندر به کوهی و آگاهی یافتن از مرگ خود
- [ ] 34.11 · سپری شدن روزگار سکندر و بردن تابوتش باسکندریه

</details>

<details>
<summary>○ 35 · پادشاهی اشکانیان (0/11 sections)</summary>

- [ ] 35.01 · پادشاهی اشکانیان
- [ ] 35.02 · آغاز داستان
- [ ] 35.03 · در خواب دیدن بابک ساسان را
- [ ] 35.04 · زادن اردشیر بابکان و سرگذشت او با اردوان
- [ ] 35.05 · نامه اردوان به بهمن پسر خود
- [ ] 35.06 · رزم اردشیر  با کردانشاه و شکست یافتن
- [ ] 35.07 · داستان کرم هفتواد
- [ ] 35.08 · لشکر کشیدن اردشیر به رزم هفتواد
- [ ] 35.09 · بازگشتن ازدشیر از رزم هفتواد
- [ ] 35.10 · رزم اردشیر با مهرک نوشزاد
- [ ] 35.11 · رفتن اردشیر به رزم هفتواد و کشتن کرم

</details>

<details>
<summary>○ 36 · پادشاهی اردشیر (0/7 sections)</summary>

- [ ] 36.01 · پادشاهی اردشیر بابکان
- [ ] 36.02 · پیش بینی کید هندی
- [ ] 36.03 · پیوند شاپور با دختر مهرک نوشزاد
- [ ] 36.04 · داستان داد و فرهنگ اردشیر
- [ ] 36.05 · اندرز اردشیر بابکان
- [ ] 36.06 · سخن فردوسی
- [ ] 36.07 · پیمان اردشیر بابکان با شاپور

</details>

<details>
<summary>○ 37 · پادشاهی شاپور پسر اردشیر سی و یک سال بود (0/2 sections)</summary>

- [ ] 37.01 · پادشاهی شاپور اردشیران
- [ ] 37.02 · رزم شاپور با رومیان و آشتی خواستن قیصر

</details>

<details>
<summary>○ 38 · پادشاهی اورمزد (0/1 sections)</summary>

- [ ] 38.01 · پادشاهی اورمزد

</details>

<details>
<summary>○ 39 · پادشاهی بهرام اورمزد (0/1 sections)</summary>

- [ ] 39.01 · پادشاهی بهرام اورمزد

</details>

<details>
<summary>○ 40 · پادشاهی بهرام نوزده سال بود (0/1 sections)</summary>

- [ ] 40.01 · پادشاهی بهرام بهرام نوزده سال بود

</details>

<details>
<summary>○ 41 · پادشاهی بهرام بهرامیان (0/1 sections)</summary>

- [ ] 41.01 · پادشاهی بهرام بهرامیان

</details>

<details>
<summary>○ 42 · پادشاهی نرسی بهرام (0/1 sections)</summary>

- [ ] 42.01 · پادشاهی نرسی بهرام

</details>

<details>
<summary>○ 43 · پادشاهی اورمزد نرسی (0/1 sections)</summary>

- [ ] 43.01 · پادشاهی اورمزد نرسی

</details>

<details>
<summary>○ 44 · پادشاهی شاپور ذوالاکتاف (0/4 sections)</summary>

- [ ] 44.01 · پادشاهی شاپور دویم
- [ ] 44.02 · رفتن شاپور به روم
- [ ] 44.03 · گریختن شاپور با کنیزک از روم
- [ ] 44.04 · پدیدار شدن مانی

</details>

<details>
<summary>○ 45 · پادشاهی اردشیر نکوکار (0/1 sections)</summary>

- [ ] 45.01 · پادشاهی اردشیر نکوکار

</details>

<details>
<summary>○ 46 · پادشاهی شاپور سوم (0/1 sections)</summary>

- [ ] 46.01 · پادشاهی شاپور سیوم

</details>

<details>
<summary>○ 47 · پادشاهی بهرام شاپور (0/1 sections)</summary>

- [ ] 47.01 · پادشاهی بهرام شاپور

</details>

<details>
<summary>○ 48 · پادشاهی یزدگرد بزه‌گر (0/9 sections)</summary>

- [ ] 48.01 · پادشاهی یزدگرد بزه
- [ ] 48.02 · آوردن نعمان، بهرام گور را بنزد پدر
- [ ] 48.03 · خشم گرفتن یزدگرد بر بهرام و زندانی کردن او
- [ ] 48.04 · بازگشتن بهرام بنزد منذر
- [ ] 48.05 · مرگ یزدگرد
- [ ] 48.06 · انجمن مهیستان ایران و برگزیدن خسرو را بپادشاهی
- [ ] 48.07 · آگاهی یافتن بهرام گور از مرگ پدر
- [ ] 48.08 · آمدن منذر و بهرام گور
- [ ] 48.09 · انجمن مهیستان ایران بار دویم

</details>

<details>
<summary>○ 49 · پادشاهی بهرام گور (0/21 sections)</summary>

- [ ] 49.01 · پادشاهی بهرام گور
- [ ] 49.02 · داستان بهرام با لنبک آبکش و براهام
- [ ] 49.03 · رفتن بهرام به خانه براهام
- [ ] 49.04 · کشتن بهرام شیران را و بازداشتن مردمان از خوردن می
- [ ] 49.05 · داستان کودک کفشگر و باز روا ساختن بهرام، خوردن می را
- [ ] 49.06 · ویران کردن و آباد کردن روزبه ده را
- [ ] 49.07 · داستان بهرام با دختر آسیابان
- [ ] 49.08 · پیدا شدن گنج و بخشیدن بهرام آنرا به ارزانیان
- [ ] 49.09 · داستان بهرام با آرزو دخت ماهیار گوهرفروش
- [ ] 49.10 · رفتن بهرام بخانه بازرگان فرشیدورد و ناخوش بازگشتن او
- [ ] 49.11 · رفتن بهرام از نخچیرگاه بخانه بازرگان
- [ ] 49.12 · رفتن بهرام بخانه زن و مرد روستایی
- [ ] 49.13 · لشکر کشیدن خاقان چین به جنگ بهرام
- [ ] 49.14 · تاختن بهرام بر لشکر خاقان و پیروز گشتن
- [ ] 49.15 · نامه بهرام به کارگزاران کشور و بخشیدن باژ
- [ ] 49.16 · خواستن فرستاده روم بدرگاه و پرسش و پاسخ
- [ ] 49.17 · گماشتن بهرام مرزبانان را بر استانها
- [ ] 49.18 · کشتن بهرام گور کرگ را در هندوستان
- [ ] 49.19 · کشتن بهرام اژدها را
- [ ] 49.20 · دادن شنگل دختر خویش را به بهرام
- [ ] 49.21 · گماردن بهرام لوریان را به رامشگری مردمان

</details>

<details>
<summary>○ 50 · پادشاهی یزدگرد هجده سال بود (0/4 sections)</summary>

- [ ] 50.01 · پادشاهی یزدگرد پسر بهرام گور
- [ ] 50.02 · پادشاهی هرمز یکسال بود
- [ ] 50.03 · پادشاهی پیروز پسر یزدگرد
- [ ] 50.04 · پادشاهی بلاش پسر پیروز

</details>

<details>
<summary>○ 51 · پادشاهی قباد چهل و سه سال بود (0/9 sections)</summary>

- [ ] 51.01 · پادشاهی قباد پسر پیروز
- [ ] 51.02 · برانگسختن بدخواهان دربار قباد را بر سوفزای
- [ ] 51.03 · بند برنهادن  و کشتن قباد
- [ ] 51.04 · بند بر نهادن قباد را و نشاندن برادرش جاماسب بر تخت
- [ ] 51.05 · بازگشتن قباد از هیتال و باز بر تخت نشستن
- [ ] 51.06 · داستان مزدک با قباد
- [ ] 51.07 · رای زدن موبدان با کسری درباره مزدک
- [ ] 51.08 · کشته شدن مزدک و مزدکیان با رای خسرو و موبدان
- [ ] 51.09 · سپری شدن روزگار قباد

</details>

<details>
<summary>○ 52 · پادشاهی کسری نوشین روان چهل و هشت سال بود (0/37 sections)</summary>

- [ ] 52.01 · پادشاهی انوشیروان
- [ ] 52.02 · بخش کردن نوشیروان پادشاهی خود بر چهار
- [ ] 52.03 · کشیدن انوشیروان سپاه را بگرگان
- [ ] 52.04 · رفتن کسری بسوی الانان براه دریا
- [ ] 52.05 · رفتن کسری به جنگ قیصر
- [ ] 52.06 · ساختن نوشیروان شهر زیب خسرو و جا دادن اسیران روم را در آن
- [ ] 52.07 · برون آمدن نوشزاد بر نوشیروان
- [ ] 52.08 · بیمار شدن نوشیروان و فتنه بر پا کردن نوش زاد
- [ ] 52.09 · خواب دیدن نوشیروان و گزارش کردن بوزرجمهر آنرا
- [ ] 52.10 · بزم نخستین بزرگمهر با شهریار و دانایان
- [ ] 52.11 · بزم دویم بزرگمهر با شهریار
- [ ] 52.12 · بزم سیوم بزرگمهر با شهریار
- [ ] 52.13 · بزم چهارم نوشیروان با بوزرجمهر و موبدان
- [ ] 52.14 · بزم پنجم نوشیروان با بوزرجمهر و موبدان
- [ ] 52.15 · بزم ششم نوشیروان با بوزرجمهر و موبدان
- [ ] 52.16 · بزم هفتم نوشیروان با بوزرجمهر و موبدان
- [ ] 52.17 · داستان مهبود با زروان و کشتن انوشیروان مهبود و پسرانش را
- [ ] 52.18 · رزم خاقان چین با هیتالیان
- [ ] 52.19 · پیام فرستادن خاقان چین به کسری
- [ ] 52.20 · پاسخ نامه کسری ار خاقان چین
- [ ] 52.21 · فرستادن انوشیروان مهران ستاد را برای دیدن و آوردن دخت خاقان
- [ ] 52.22 · بازگشتن خاقان و کشیدن انوشیروان از گرگان به تیسفون
- [ ] 52.23 · سخن گفتن بزرگمهر پیش انوشیروان
- [ ] 52.24 · داستان در نهادن شترنگ
- [ ] 52.25 · نامه کسری به رای هند
- [ ] 52.26 · داستان پدید آمدن شترنج در هندوستان
- [ ] 52.27 · رزم تلخند
- [ ] 52.28 · پیام فرستادن تلخند به گو
- [ ] 52.29 · گفتار اندر آوردن داستان کلیله و دمنه
- [ ] 52.30 · اندر آزار کسری از بزرگمهر
- [ ] 52.31 · آوردن فرستاده قیصر، درجی بسته و پرسیدن درباره آن
- [ ] 52.32 · نامه کسری به هرمزد
- [ ] 52.33 · سخن پرسیدن موبد از کسری
- [ ] 52.34 · آگاهی یافتن کسری از مرگ قیصر روم
- [ ] 52.35 · داستان موزه فروش با کسری
- [ ] 52.36 · پوزش خواستن قیصر از نوشیروان
- [ ] 52.37 · گزیدنکسری هرمزد را به جانشیتی خود

</details>

<details>
<summary>○ 53 · پادشاهی هرمزد دوازده سال بود (0/18 sections)</summary>

- [ ] 53.01 · پادشاهی هرمزد نوشینروان
- [ ] 53.02 · کشتن هرمزد وزیران و یاران پدرش را
- [ ] 53.03 · آمدن بهرام پور گشسب نزد هرمز
- [ ] 53.04 · کشیدن بهرام پورگشسب لشکر را بجنگ ساوه شاه
- [ ] 53.05 · فرستادن بهرام سرساوه شاه را بنزد هرمز
- [ ] 53.06 · آگاه شدن پرموده از کار ساوه شاه
- [ ] 53.07 · رسیدن نامه بهرام پورگشسب به هرمز
- [ ] 53.08 · رسیدن نامه هرمز به بهرام و خشم گرفتن بهرام بر پرموده
- [ ] 53.09 · آمدن خاقان به نزد هرمز
- [ ] 53.10 · بازگشت خاقان
- [ ] 53.11 · نامه سرزنش هرمز ببهرام و فرستادن دوکدان و جامه زنان برای او
- [ ] 53.12 · پوشیدن بهرام جامه زنان را و نمودن آن بسران سپاه
- [ ] 53.13 · دیدن بهرام زنی را در کاخ و آگاهی دادن او از پیشامدها
- [ ] 53.14 · درم زدم بهرام بنام خسرو
- [ ] 53.15 · آگاه شدن هرمز از کار بهرام و گریختن خسرو از تیسفون
- [ ] 53.16 · بند کردن هرمز گستهم و بندوی خالان خسرو را
- [ ] 53.17 · فرستادن هرمز آیین گشسب را بنزد بهرام
- [ ] 53.18 · شکستن ایرانیان زندان هرمز را

</details>

<details>
<summary>○ 54 · پادشاهی خسرو پرویز (0/53 sections)</summary>

- [ ] 54.01 · پادشاهی خسرو پرویز
- [ ] 54.02 · نشستن خسرو بر تخت شاهی
- [ ] 54.03 · آگاهی بهرام از کور شدن هرمز و لشکر کشیدن او بجنگ خسرو
- [ ] 54.04 · پند دادن گردیه برادرش را
- [ ] 54.05 · سگالش کردن خسرو با سران سپاه خود
- [ ] 54.06 · رفتن خسرو بنزد پدر و کشته شدن هرمز
- [ ] 54.07 · گریختن خسرو با گستهم و بندوی
- [ ] 54.08 · پادشاهی بهرام پورگشسپ یکسال و شش ماه بود
- [ ] 54.09 · چاره بندوی با بهرام سیاوشان در کشتن بهرام و گریختن او
- [ ] 54.10 · گریختن خسرو
- [ ] 54.11 · آگاهی دادن راهب خسرو را از آینده
- [ ] 54.12 · پاسخ خسرو و پیمان
- [ ] 54.13 · طلسم کردن قیصر و گشادن خرّاد برزین آنرا
- [ ] 54.14 · گزارش دادن خراد برزین از دیدن هندوان و پند دادن او به قیصر
- [ ] 54.15 · فرستادن قیصر لشکر و دختر خود را نزد خسرو
- [ ] 54.16 · آگاهی بهرام پورگشسب از آمدن خسرو از روم
- [ ] 54.17 · رزم خسرو با بهرام و کشته شدن کوت رومی
- [ ] 54.18 · دودیگر رزم خسرو با بهرام چوبینه و شکست خسرو
- [ ] 54.19 · گفتار فردوسی در سوگ فرزند
- [ ] 54.20 · رفتن بهرام پورگشسب بنزد خاقان چین
- [ ] 54.21 · کشته شدن مقاتوره بر دست بهرام چوبینه
- [ ] 54.22 · کشتن بهرام چوبینه شیر را و دادن خاقان دختر خود را باو
- [ ] 54.23 · آگاه شدن خسرو از کار بهرام و نامه نوشتن بخاقان
- [ ] 54.24 · فرستادن خسرو خراد برزین را برای چاره گری در کار بهرام
- [ ] 54.25 · چاره جویی خراد برزین در کشتن بهرام
- [ ] 54.26 · کشتن قلون بهرام را
- [ ] 54.27 · آگاهی خاقان از کشته شدن بهرام و برباد دادن خان و مان قلون را
- [ ] 54.28 · آگاه شدن خسرو از کشته شدن بهرام و نواختن وی خراد برزین را
- [ ] 54.29 · خواستار شدن خاقان گردیه را
- [ ] 54.30 · رای زدن گردیه با بزرگان سپاه
- [ ] 54.31 · آگاه شدن خاقان از گریختن گردیه و ایرانیان
- [ ] 54.32 · نامه گردیه به گردوی برادر خود و کشتن خسرو بندوی را
- [ ] 54.33 · برانگیختن خسرو گردوی گردیه را بکشتن شویش گستهم
- [ ] 54.34 · رفتن گردیه بنزد خسرو و بزنی خواستن خسرو وی را
- [ ] 54.35 · هنر نمودن گردیه پیش خسرو
- [ ] 54.36 · فرستادن خسرو مرزبان بد سرشت را به ری و تنگ کردن او زندگی را
- [ ] 54.37 · بر مردمان
- [ ] 54.38 · بازی ساختن گردیه و بخشیدن خسرو مردمان ری را
- [ ] 54.39 · بخش کردن خسرو سپاهیان را بر چهار سوی کشور
- [ ] 54.40 · زادن شیرویه فرزند خسرو از دختر قیصر
- [ ] 54.41 · داستان خسرو و شیرین
- [ ] 54.42 · آیین شکار خسرو و دیدن او شیرین را
- [ ] 54.43 · پند دادن بزرگان خسرو را در کار شیرین
- [ ] 54.44 · پاسخ خسرو بایرانیان درباره شیرین
- [ ] 54.45 · کشتن شیرین مریم را و بند کردن خسرو شیروی را
- [ ] 54.46 · ساختن خسرو تخت تاقدیس را
- [ ] 54.47 · داستان باربد خنیاگر
- [ ] 54.48 · ساختن خسرو ایوان مداین را
- [ ] 54.49 · گفتار درباره خسرو پرویز
- [ ] 54.50 · فریب خسرو در کار گراز و قیصر
- [ ] 54.51 · رها کردن سران شیرویه را
- [ ] 54.52 · غوغا کردن بر پادشاهی شیروی
- [ ] 54.53 · گرفتار شدن خسرو

</details>

<details>
<summary>○ 55 · پادشاهی شیرویه (0/6 sections)</summary>

- [ ] 55.01 · پادشاهی شیرویه
- [ ] 55.02 · پاسخ خسرو مر شیرویه را
- [ ] 55.03 · رای زدن قباد با بزرگان درباره خسرو
- [ ] 55.04 · زاری کردن باربد بر خسرو
- [ ] 55.05 · کشته شدن خسرو بر دست مهرهرمزد
- [ ] 55.06 · کشتن شیرین خود را و کشته شدن شیرویه

</details>

<details>
<summary>○ 56 · پادشاهی اردشیر شیروی (0/2 sections)</summary>

- [ ] 56.01 · پادشاهی  اردشیر شیروی
- [ ] 56.02 · کشته شدن اردشیر بر دست پیروز خسرو

</details>

<details>
<summary>○ 57 · پادشاهی فرایین (0/1 sections)</summary>

- [ ] 57.01 · پادشاهی گراز نامبردار به فرایین

</details>

<details>
<summary>○ 58 · پادشاهی پوران دخت (0/1 sections)</summary>

- [ ] 58.01 · پادشاهی  پوراندخت

</details>

<details>
<summary>○ 59 · پادشاهی آزرم دخت (0/1 sections)</summary>

- [ ] 59.01 · پادشاهی  آزرم دخت

</details>

<details>
<summary>○ 60 · پادشاهی فرخ زاد (0/1 sections)</summary>

- [ ] 60.01 · پادشاهی فرخ زاد

</details>

<details>
<summary>○ 61 · پادشاهی یزدگرد (0/14 sections)</summary>

- [ ] 61.01 · پادشاهی یزدگرد
- [ ] 61.02 · تاخت کردن سعد وقاص بایران و فرستادن یزدگرد رستم فرخزاد را
- [ ] 61.03 · بجنگ او
- [ ] 61.04 · *
- [ ] 61.05 · نامه رستم فرخزاد به سعد ابی وقاص
- [ ] 61.06 · پاسخ سعد وقاص بنامه رستم فرخزاد
- [ ] 61.07 · رای زدن یزدگرد باایرانیان و رفتن بسوی خراسان
- [ ] 61.08 · نامه یزدگرد بمرزبانان توس
- [ ] 61.09 · بر انگیختن ماهوی سوری بیژن را بجنگ یزدگرد
- [ ] 61.10 · شکست یزدگرد و گریختن او اندر آسیا
- [ ] 61.11 · بر تخت نشستن ماهوی سوری
- [ ] 61.12 · آگاه شدن بیژن از کشته شدن یزدگرد و لشکر کشیدن او بجنگ
- [ ] 61.13 · ماهوی سوری
- [ ] 61.14 · گرفتار شدن ماهوی سوری و کشته شدنش بفرمان بیژن

</details>
<!-- chapter-checklist:end -->

## Deployment and security

[shahnameh.world](https://shahnameh.world) runs entirely on Cloudflare Workers
Static Assets and its CDN. GitHub Actions checks pull requests without
production credentials. An owner push or merge to `main` checks and builds the
site, then deploys that exact build in a separate job. `develop`, if used,
runs checks only. See [DEPLOY.md](DEPLOY.md) for the token and environment setup.

Only maintainers may update `main` or `develop`. Production credentials
belong only in the restricted `production` environment,
never in source, prompts, reports or browser-facing `VITE_` variables.

See [SECURITY.md](SECURITY.md) for reporting a vulnerability.

## Find your way around

| Where | What |
| --- | --- |
| [DESIGN.md](DESIGN.md) | Art direction, typography, motion and architecture |
| [AGENTS.md](AGENTS.md) | Section planning, claims and builder responsibilities |
| [art/STYLE.md](art/STYLE.md) | Painting rules and prompt template |
| [art/characters/](art/characters/) | Recurring character sheets |
| [docs/BUILDER_BRIEF.md](docs/BUILDER_BRIEF.md) | Complete builder checklist |
| [reports/](reports/) | Section results and known limitations |
| [sound/SOUND.md](sound/SOUND.md) | Generative music and sound criteria |
| [text/](text/) | The complete source text and table of contents |
| [DEPLOY.md](DEPLOY.md) | Cloudflare hosting, CI and DNS |

Source text: Pejman Pourhossein's 1391 SH compilation, distributed by takbook.com
([original PDF](text/shahnameh-ferdowsi.pdf), preface on physical page 4).
It credits Joneydi's 1387 edition, Ramazani's 1354 edition, RiRa and Ganjoor.
See [text provenance and extraction limitations](text/README.md).
Illustrations are generated for this project; documentation previews are
smaller JPEG copies of the shipped AVIF paintings. Original generated PNGs,
local credentials and generated check output are excluded from Git.

[^chapters]: The book is these 61 chapters. A section id is the chapter number and that section's place in the chapter, so `10.01` belongs to chapter 10. Empty headings were joined into the section after them, so a few numbers are skipped: `07.13`, and `13.06`, `13.08`, `13.10`, `13.12`, `13.14`, `13.16` and `13.18`. The verse text is unchanged.
