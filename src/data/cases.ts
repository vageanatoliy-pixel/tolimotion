/* Case-study content, shared by the home page and the case pages (/work/cissp-masterclass-ads/,
   /work/fitrise-stadium-intro/, /work/bundr-app-teaser/). Moved here from the case pages' frontmatter on 2026-11-21 so the text
   lives in one place. Edit copy here, not in the pages. Files live in /public/work/cissp/, /public/work/fitrise/ and /public/work/bundr/. */
import { ad1, ad2, type Board } from './cissp-storyboard';

/* ======================= CISSP MasterClass ads (Destination Certification) ======================= */
type Fmt = { ratio: string; use: string; gif: string; still: string; size: string; file: string; w: number; h: number; alt: string; loop: string };
type Ad = {
  id: string; n: string; name: string; len: string; text: string;
  film: { src: string; poster: string; note: string };
  formats: Fmt[]; boards: Board[];
};
export const cisspAds: Ad[] = [
  {
    id: 'ad1', n: '01', name: 'A mile wide', len: '37 s',
    text: 'CISSP covers a huge syllabus, so people over-study what they already know and miss the rest. The ad drops from that line straight into the course: a lesson ends, a quick check follows, and the answers build a review guide that pulls the weak domains to the top.',
    film: { src: '/work/cissp/ad1-16x9.mp4', poster: '/work/cissp/ad1-16x9.jpg', note: '37 s · sound on' },
    formats: [
      { ratio: '1:1', use: 'Feed', loop: 'case-ad1-1x1', gif: '/work/cissp/ad1-1x1.gif', still: '/work/cissp/ad1-1x1.jpg', size: '12.3 MB', file: 'CISSP-MasterClass_AD1_1x1', w: 400, h: 400,
        alt: 'Ad 1 in square format: topic pills float over the line “An inch deep”, then the course player, quick check questions, the review guide and the pass rate.' },
      { ratio: '9:16', use: 'Stories · Reels', loop: 'case-ad1-9x16', gif: '/work/cissp/ad1-9x16.gif', still: '/work/cissp/ad1-9x16.jpg', size: '8.3 MB', file: 'CISSP-MasterClass_AD1_9x16', w: 270, h: 480,
        alt: 'Ad 1 in vertical format, re-framed for a phone: the same scenes stacked for a tall screen.' },
    ],
    boards: ad1,
  },
  {
    id: 'ad2', n: '02', name: 'The exam adapts', len: '21 s',
    text: 'The real CISSP exam adapts to every answer. This ad puts the viewer inside the CAT exam simulator — start the exam, answer against the clock, read the score report — so “it already feels familiar” is shown, not claimed.',
    film: { src: '/work/cissp/ad2-16x9.mp4', poster: '/work/cissp/ad2-16x9.jpg', note: '21 s · sound on' },
    formats: [
      { ratio: '1:1', use: 'Feed', loop: 'case-ad2-1x1', gif: '/work/cissp/ad2-1x1.gif', still: '/work/cissp/ad2-1x1.jpg', size: '9.6 MB', file: 'CISSP-MasterClass_AD2_1x1', w: 400, h: 400,
        alt: 'Ad 2 in square format: “Works just like the real exam” above a timed exam question with an answer being picked.' },
      { ratio: '9:16', use: 'Stories · Reels', loop: 'case-ad2-9x16', gif: '/work/cissp/ad2-9x16.gif', still: '/work/cissp/ad2-9x16.jpg', size: '7.9 MB', file: 'CISSP-MasterClass_AD2_9x16', w: 270, h: 480,
        alt: 'Ad 2 in vertical format: the simulator dashboard, an exam question on the clock, the score report and the pass rate, stacked for a phone.' },
    ],
    boards: ad2,
  },
];
export const cisspFacts: [string, string][] = [
  ['Client', 'Destination Certification'],
  ['Product', 'CISSP MasterClass'],
  ['Formats', '16:9 · 1:1 · 9:16'],
  ['Length', '37 s + 21 s'],
  ['Role', 'Storyboard, design, motion, sound'],
  ['Year', '2026'],
];

export const cissp = {
  label: 'Case · Product ads',
  title: 'Two ads that show the course working.',
  titleEm: 'working',
  seoTitle: 'CISSP MasterClass ads — Toli Herasymenko',
  description: 'Two performance ads for Destination Certification’s CISSP MasterClass — storyboard, design, motion and sound — each cut for 16:9, 1:1 and 9:16.',
  lead: 'Ads for the CISSP MasterClass by Destination Certification. Instead of listing features, each one walks through the product the way a student meets it, then lands on the pass rate. Both are cut three ways: 16:9 for YouTube and the web, 1:1 for the feed, 9:16 for Stories and Reels.',
  heroLoop: { name: 'cissp-ad1-sort', alt: 'Ad 1: the personal review guide re-sorts itself, pulling the weakest exam domains to the top.' },
  reframed: 'Re-framed, not cropped: for each shape the camera, the captions and the UI are laid out again in After Effects, so nothing important sits under a crop line.',
  board: { title: 'Every beat, in order.', lead: 'Grey blocks for what is on screen, dashed marks for where the camera and the UI move, and the line each beat lands on.' },
  notes: [
    ['Product first', 'Every screen is the real course UI rebuilt as clean layers, so each claim in the voice-over has a click on screen to back it.'],
    ['One camera', 'Each ad is a single 3D camera moving over flat boards. Pushes land on the button a student would press next, so the cuts read as one session.'],
    ['One mix', 'Voice-over, music and effects are mixed once on the master and carried into all three formats, frame for frame.'],
  ] as [string, string][],
  ask: 'Need product ads that show your app working — in every format?',
  subject: 'Project like the CISSP ads',
};

/* ======================= Fitrise: stadium LED intro + reels ======================= */
type Cut = {
  id: string; n: string; name: string; text: string; gif: string; still: string; mp4: string; loop: string;
  gifSize: string; mp4Size: string; file: string; note: string; alt: string;
};
export const fitCuts: Cut[] = [
  {
    id: 'clean', n: '01', name: 'Clean',
    text: 'The calm version. Each screen lands, holds long enough to read from the stands, and hands over to the next through the same yellow bar.',
    loop: 'fitrise-led-clean', gif: '/work/fitrise/clean-r1.gif', still: '/work/fitrise/clean.png', mp4: '/work/fitrise/clean-r1.mp4',
    gifSize: '7.7 MB', mp4Size: '6.0 MB', file: 'Fitrise_LED_Intro_Clean_1440x270_r1', note: '1 px = 1 LED',
    alt: 'Fitrise LED intro, clean cut: yellow text on navy — Excuses scoren niet, Actie wel, Kom in beweging — ending on the Fitrise logo with Personal training, Leefstijlcoaching, Bedrijfsfitness.',
  },
  {
    id: 'flashy', n: '02', name: 'Flashy',
    text: 'Same story, louder. The first line is typed with the bar as a blinking cursor, every hit flashes, the letters jump in a stadium wave and the background pulses with light.',
    loop: 'fitrise-led-flashy', gif: '/work/fitrise/flashy-r1.gif', still: '/work/fitrise/flashy.png', mp4: '/work/fitrise/flashy-r1.mp4',
    gifSize: '11.2 MB', mp4Size: '10.0 MB', file: 'Fitrise_LED_Intro_Flashy_1440x270_r1', note: 'Flashes kept under 3 per second',
    alt: 'Fitrise LED intro, flashy cut: the first line is typed letter by letter behind a blinking yellow cursor, words flash on every hit, ending on the Fitrise logo with its three services.',
  },
];
type Reel = { id: string; n: string; name: string; badge?: string; text: string; gif: string; still: string; gifSize: string; file: string; alt: string; loop: string };
export const fitReels: Reel[] = [
  {
    id: 's1', n: '01', name: 'Brand serif', badge: 'Closest to brand',
    text: 'IBM Plex Serif — the brand font for quotes — with the key words in yellow italic. Each word slides in and the line re-centres around it.',
    loop: 'fitrise-cap-s1', gif: '/work/fitrise/reels/s1-brand-serif.gif', still: '/work/fitrise/reels/s1-brand-serif.jpg', gifSize: '5.0 MB', file: 'Fitrise_Reel_Captions_01_Brand_Serif',
    alt: 'Caption style 01 on a talking-head reel: white serif words appear one by one under the speaker, the key words “heel snel” in yellow italic.',
  },
  {
    id: 's2', n: '02', name: 'Site italic',
    text: 'Inter Italic, like the headings on fitrise.nl. Words rise from the baseline; key words turn yellow and get the underline from the site menu.',
    loop: 'fitrise-cap-s2', gif: '/work/fitrise/reels/s2-site-italic.gif', still: '/work/fitrise/reels/s2-site-italic.jpg', gifSize: '6.1 MB', file: 'Fitrise_Reel_Captions_02_Site_Italic',
    alt: 'Caption style 02: white italic sans words rise from a baseline, the key words in bold yellow italic with a yellow underline.',
  },
  {
    id: 's3', n: '03', name: 'Highlight bar',
    text: 'Heavy italic caps. Key words sit on a yellow bar cut at the 30° angle of the logo, with the three stripes from the logo mark.',
    loop: 'fitrise-cap-s3', gif: '/work/fitrise/reels/s3-highlight-bar.gif', still: '/work/fitrise/reels/s3-highlight-bar.jpg', gifSize: '5.2 MB', file: 'Fitrise_Reel_Captions_03_Highlight_Bar',
    alt: 'Caption style 03: bold italic capitals punch in, the key words in navy on a slanted yellow bar with three yellow stripes.',
  },
  {
    id: 's4', n: '04', name: 'LED karaoke',
    text: 'The language of the stadium intro: Oswald caps on a navy panel with the yellow bar. The word he is saying turns yellow and a cursor follows it.',
    loop: 'fitrise-cap-s4', gif: '/work/fitrise/reels/s4-led-karaoke.gif', still: '/work/fitrise/reels/s4-led-karaoke.jpg', gifSize: '6.1 MB', file: 'Fitrise_Reel_Captions_04_LED_Karaoke',
    alt: 'Caption style 04: condensed capitals on a navy panel with a yellow edge bar; the spoken word turns yellow with a yellow cursor under it.',
  },
];
type Title = { id: string; n: string; name: string; badge?: string; text: string; img: string; alt: string };
export const fitTitles: Title[] = [
  { id: 't1', n: '01', name: 'Brand quote', badge: 'Closest to brand',
    text: 'His words as a quote in IBM Plex Serif, his name in yellow caps, the logo mark as a tonal pattern.',
    img: '/work/fitrise/reels/t1-brand-quote.jpg',
    alt: 'Title design 01: quote “Wat je bent afgevallen, ben je ook weer heel snel aangekomen.” in white serif with the last words in yellow, name Ulrich Heidstra in yellow caps, on a navy fade.' },
  { id: 't2', n: '02', name: 'Site hero',
    text: 'The fitrise.nl hero: yellow Inter Italic over a darkened photo, with the yellow button.',
    img: '/work/fitrise/reels/t2-site-hero.jpg',
    alt: 'Title design 02: “Afgevallen… en weer snel aangekomen?” in large yellow italic, a yellow Jojo-effect button below.' },
  { id: 't3', n: '03', name: 'Stripes',
    text: 'Bold italic caps on slanted bars; the stripes of the logo rise into the yellow arrow.',
    img: '/work/fitrise/reels/t3-stripes.jpg',
    alt: 'Title design 03: white italic caps on slanted navy bars, Jojo-effect in navy on a yellow arrow bar, four yellow stripes rising from the corner.' },
  { id: 't4', n: '04', name: 'LED campaign',
    text: 'The stadium intro on a phone: Oswald on navy, the yellow bar, the slash and the 30° stripes.',
    img: '/work/fitrise/reels/t4-led-campaign.jpg',
    alt: 'Title design 04: condensed white and yellow capitals on a navy panel with a yellow bar and slash, Jojo-effect large.' },
];
export const fitFacts: [string, string][] = [
  ['Client', 'Fitrise'],
  ['Canvas', '1440 × 270 px'],
  ['Screen', 'P6 LED, 9.6 × 1.8 m'],
  ['Length', '15 s · 25 fps'],
  ['Role', 'Storyboard, motion'],
  ['Year', '2026'],
];

export const fitrise = {
  label: 'Case · Stadium LED',
  title: 'A 15-second intro for a stadium ribbon.',
  titleEm: 'stadium',
  seoTitle: 'Fitrise stadium intro — Toli Herasymenko',
  description: 'A 15-second logo intro for Fitrise on a 1440 × 270 stadium LED ribbon — two cuts, clean and flashy — plus four caption styles for the coach’s Instagram reels.',
  lead: 'Logo intro for Fitrise — personal training, lifestyle coaching and corporate fitness — made for a 9.6 × 1.8 m LED board. One yellow bar carries all four screens: it writes the line, floods the wall, fires across and lands as the slash in the logo.',
  heroLoop: { name: 'fitrise-led-flashy', alt: 'The flashy cut playing: bold words punch across the navy LED strip, the yellow bar sweeps and the Fitrise logo resolves.' },
  notes: [
    ['Pixel-true', 'Rendered at exactly 1440 × 270, so the player maps one pixel to one LED. No scaling, no soft edges.'],
    ['Flat brand colours', 'Navy, yellow and white straight from the brand. No gradients or fine lines that shimmer on camera.'],
    ['Safe to flash', 'Full-screen flashes only at the big transitions, checked frame by frame against the broadcast limit of three per second.'],
  ] as [string, string][],
  reels: {
    label: 'Next · Instagram Reels',
    title: 'From the stadium to the phone.',
    lead: 'Fitrise founder Ulrich Heidstra films short talks about training and lifestyle. Three layers make a reel stop the scroll and still look like Fitrise: a hook for the first second, a title in the brand look and captions that follow his voice. All built on one 11-second clip about the yo-yo effect.',
    hook: {
      step: '01 · The hook', title: 'One line, landed in a second.',
      copy: 'The opener lifts the strongest line of the talk into a glowing lockup in Fitrise yellow and navy: a flash, the pill, the line word by word, a comet underneath and JOJO-EFFECT popping letter by letter. Everything is on screen before he finishes the first sentence — then it keeps breathing, so the frame never freezes.',
      loop: 'fitrise-hook-full',
      alt: 'Animated hook: a yellow pill with “Afgevallen…” blurs in, “en weer snel aangekomen?” appears word by word, a white comet streaks under it and JOJO-EFFECT pops letter by letter in glowing yellow, with floating question marks.',
      gif: '/work/fitrise/reels/hook.gif', gifSize: '7.2 MB', file: 'Fitrise_Reel_Hook',
    },
    titlesStep: '02 · Titles', titlesTitle: 'The same moment, four ways.',
    captionsStep: '03 · Captions', captionsTitle: 'Every word on the frame he says it.',
    notes: [
      ['Sound off, still clear', 'Words are timed to his voice from a word-level transcript of the Dutch audio. Nothing is paraphrased.'],
      ['Brand, not preset', 'Navy, yellow, Inter and IBM Plex Serif straight from the Fitrise style sheet, and the stripes of the logo mark.'],
      ['One template, every reel', 'Each style is an After Effects template: a new clip and its transcript go in, the words time and centre themselves.'],
    ] as [string, string][],
  },
  ask: 'Need a screen intro, a logo animation or a reel system?',
  subject: 'Project like the Fitrise intro',
};

/* ======================= Bundr: app teaser (Ulrich Heidstra) ======================= */
type Scene = { id: string; n: string; line: string; en: string; text: string; loop: string; alt: string };
export const bundrScenes: Scene[] = [
  { id: 'route', n: '01', line: 'Loop je rondje', en: 'Run your lap',
    text: 'The route draws itself over the map, then the camera pulls back and the map becomes the phone screen.',
    loop: 'bundr-route', alt: 'An orange route line draws itself across a light street map under the caption “Loop je rondje”.' },
  { id: 'bunders', n: '02', line: 'Ontdek nieuwe bunders', en: 'Discover new bunders',
    text: 'The tiles of the map you ran through fill in orange: 23 new, 145 found before.',
    loop: 'bundr-bunders', alt: 'On the phone, map tiles along a run fill in orange one by one; a legend counts 23 new and 145 earlier tiles.' },
  { id: 'feed', n: '03', line: 'Volg elkaars runs', en: 'Follow each other’s runs',
    text: 'A teal wipe opens the activity feed, which scrolls through friends’ runs with distance, time, pace and comments.',
    loop: 'bundr-feed', alt: 'The Activiteiten feed scrolls on the phone: run cards with a route map, distance, duration, pace, likes and comments.' },
  { id: 'badges', n: '04', line: 'Verdien badges', en: 'Earn badges',
    text: 'The badge list scrolls on to a secret badge, and a sheet slides up to reveal it.',
    loop: 'bundr-badges', alt: 'The Badges screen scrolls to secret badges, then a sheet slides up showing the unlocked badge “Rondje rond”.' },
  { id: 'ranking', n: '05', line: 'Klim in de ranking', en: 'Climb the ranking',
    text: 'Your place in the national ranking counts up from #145 to #2, and the top three line up on the podium.',
    loop: 'bundr-ranking', alt: 'The Ranking screen: the position number counts from 145 to 2, with XP totals and a top-three podium below.' },
  { id: 'share', n: '06', line: 'Deel je run', en: 'Share your run',
    text: 'The share card with photo, route and stats lands, then the screen turns orange for the logo and the website.',
    loop: 'bundr-share', alt: 'A share card with a runner’s photo, the route and stats, then an orange end screen with the Bundr logo and www.ik-bundr.nl.' },
];
export const bundrFacts: [string, string][] = [
  ['Client', 'Bundr'],
  ['Product', 'Running app (Dutch)'],
  ['Format', '9:16 · 1080 × 1920'],
  ['Length', '20 s · 25 fps'],
  ['Role', 'Motion design, 3D phone, sound'],
  ['Year', '2026'],
];

export const bundr = {
  label: 'Case · App teaser',
  title: 'A 20-second teaser for a running app.',
  seoTitle: 'Bundr app teaser — Toli Herasymenko',
  description: 'A 20-second vertical teaser for Bundr, a Dutch running app: six app screens on a 3D phone, one camera move, Dutch captions, music and sound design.',
  lead: 'Teaser for Bundr, a Dutch running app: your runs fill in tiles on the map, friends follow each other’s runs, earn badges and climb a ranking. The video walks through the app in the order a runner meets it — one short Dutch line per screen — and ends on the logo and the website.',
  film: { src: '/work/bundr/teaser-9x16.mp4', poster: '/work/bundr/teaser-9x16.jpg', chip: 'Watch the teaser · 0:20', note: '20 s · sound on' },
  download: { src: '/work/bundr/Bundr_Teaser_1080x1920.mp4', file: 'Bundr_Teaser_1080x1920_25fps.mp4', label: 'Download MP4', size: '23.7 MB', note: '1080 × 1920 · 25 fps · with sound' },
  scenes: { label: 'Six screens', title: 'One line per screen.', lead: 'Each scene is one feature of the app and one short Dutch line, timed to the music.' },
  notes: [
    ['Real screens, sharp', 'Every screen comes from the app’s own clickable prototype, captured as vector files, so text and UI stay crisp when the camera pushes in. Long lists are captured in full and really scroll.'],
    ['A 3D phone, one camera', 'The phone is a Cinema 4D model with a moving glare on the glass. One 3D camera pushes in and pulls back between the screens, so the six scenes play as one take.'],
    ['Cut to the beat', 'The music is edited to exactly 20 seconds with its own start and ending. Whooshes, pops and clicks land on every move, tile and caption.'],
  ] as [string, string][],
  ask: 'Launching an app and need a short teaser for it?',
  subject: 'Project like the Bundr teaser',
};

/* ---------- BUFF · Intel Gamer Days promo (creative test) ----------
   Text follows the production note in ~/Documents/buff-test/production-note-draft.md. */
export type BuffTile = { kind: 'still' | 'loop'; file: string; label: string; text: string; alt: string; half?: boolean };
export type BuffRow = { id: string; num?: string; title: string; text: string; tiles: BuffTile[] };

export const buffFacts: [string, string][] = [
  ['Type', 'Creative test, archived campaign'],
  ['Made for', 'BUFF'],
  ['Format', '16:9 · 1920 × 1080'],
  ['Length', '31 s · 24 fps'],
  ['Role', 'Storyboard, motion design, 3D, AI shots, sound design'],
  ['Time', 'About three days'],
  ['Year', '2026'],
];

export const buffBoards: [string, string][] = [
  ['board-01', 'Storyboard frame 1: the player at his desk in a purple room, with the line Play Valorant.'],
  ['board-04', 'Storyboard frame 4: the lime YOU row at rank 27 with 1.275 points under Earn points.'],
  ['board-06', 'Storyboard frame 6: the UK leaderboard with the laptop as the reward for rank 1.'],
  ['board-08', 'Storyboard frame 8: Reach #1, the YOU row on top with 9.121 points.'],
  ['board-11', 'Storyboard frame 11: Win Big, the MSI laptop on blue with confetti.'],
  ['board-12', 'Storyboard frame 12: the end card with the three lines, the BUFF coin and the logos.'],
];

/* Generated shots: tiles stand in the order the work went. */
export const buffShots: BuffRow[] = [
  { id: 'desk', num: '0:00–0:03', title: 'The player at the desk',
    text: 'A human opening without a shoot. The stills were generated first, then each one became the first frame of a generated video. The monitor was generated as a green screen, and the gameplay was tracked and keyed into it in After Effects.',
    tiles: [
      { kind: 'still', file: 'still-desk-wide', label: 'Generated still, wide', text: 'Seedream 5.0 Pro', alt: 'Generated still: a player with headphones leans back in a chair in a purple room, the monitor is plain green.' },
      { kind: 'still', file: 'still-desk-close', label: 'Generated still, close', text: 'Seedream 5.0 Pro', alt: 'Generated still: the same player from behind, closer, in front of the green monitor.' },
      { kind: 'loop', file: 'buff-3d-desk', label: '3D mock-up', text: 'Blender. It set the camera move', alt: 'Grey 3D mock-up of the same room: a simple figure in a chair, a desk and a monitor, first wide, then close.' },
      { kind: 'loop', file: 'buff-gen-desk', label: 'Generated video', text: 'Seedance 2.0 Fast', half: true, alt: 'Generated video: the player sits back, then sits up, takes the mouse and plays in front of the green monitor.' },
      { kind: 'loop', file: 'buff-film-desk', label: 'In the film', text: 'Gameplay, titles and coin added in After Effects', half: true, alt: 'The finished opening: gameplay on the monitor, the lines Play Valorant, Earn points, Win big and a flying BUFF coin.' },
    ] },
  { id: 'win', num: '0:18–0:21', title: 'The win reaction',
    text: 'Two stills, a calm face and a smile, gave the shot a controlled start and end. The pause before the smile was shortened so the reaction lands on the music. Extra green and blue light was added in After Effects.',
    tiles: [
      { kind: 'loop', file: 'buff-3d-win', label: '3D mock-up', text: 'Blender. Camera angle and the change of expression', alt: 'Grey 3D mock-up: a simple figure with headphones looks at the monitor and starts to smile.' },
      { kind: 'still', file: 'still-win-calm', label: 'First frame', text: 'Seedream 5.0 Pro', alt: 'Generated still: the player looks at the monitor with a calm face.' },
      { kind: 'still', file: 'still-win-smile', label: 'Last frame', text: 'Seedream 5.0 Pro', alt: 'Generated still: the same player with a wide smile.' },
      { kind: 'loop', file: 'buff-gen-win', label: 'Generated video', text: 'Kling 4.0, from the first to the last frame', half: true, alt: 'Generated video: the calm face turns into surprise and then a wide smile.' },
      { kind: 'loop', file: 'buff-film-win', label: 'In the film', text: 'Rank row, confetti and light added in After Effects', half: true, alt: 'The finished shot: the lime #1 YOU row glows next to the smiling player, confetti falls.' },
    ] },
  { id: 'ribbon', num: '0:21–0:23', title: 'The light that becomes the prize',
    text: 'The #1 row turns into a ribbon of light that opens the laptop. It started as two simple graphic frames, a lime bar and a blue glow. The light was generated on black and layered into the scene.',
    tiles: [
      { kind: 'still', file: 'still-ribbon-first', label: 'First frame', text: 'Plain graphic', half: true, alt: 'A glowing lime bar on black.' },
      { kind: 'still', file: 'still-ribbon-last', label: 'Last frame', text: 'Plain graphic', half: true, alt: 'A blue glow with small confetti squares on black.' },
      { kind: 'loop', file: 'buff-gen-ribbon', label: 'Generated video', text: 'Seedance 2.0 Fast, from the first to the last frame', half: true, alt: 'Generated video: the lime bar stretches into a ribbon of light that curls into a blue spiral.' },
      { kind: 'loop', file: 'buff-film-ribbon', label: 'In the film', text: 'Rank row, laptop and confetti are separate layers', half: true, alt: 'The finished shot: the ribbon leaves the #1 YOU row and wraps around the dark laptop on blue.' },
    ] },
];

export const buffModels: BuffRow[] = [
  { id: 'laptop', num: 'Blender', title: 'The laptop',
    text: 'The MSI Sword 16 HX, modelled from the product photos. The model opens inside the light, then switches to the real product photo for the prize frame, so the product stays accurate.',
    tiles: [
      { kind: 'loop', file: 'buff-3d-laptop', label: 'Model', text: 'Opening and turning', half: true, alt: 'Grey 3D model of the MSI laptop opens and turns to the camera.' },
      { kind: 'loop', file: 'buff-film-laptop', label: 'In the film', text: 'Opens in the light, then the screen lights up', half: true, alt: 'In the film the dark laptop opens inside the ribbon of light, then lights up as the product photo next to Win Big.' },
    ] },
  { id: 'portal', num: 'Blender', title: 'The confetti portal',
    text: 'Real 3D confetti that draws the Intel Gamer Days spiral behind the laptop.',
    tiles: [
      { kind: 'loop', file: 'buff-3d-portal', label: 'Model', text: 'One square spiral, drawn from nothing', half: true, alt: 'Grey 3D confetti gathers into a square spiral, then the camera dives into it.' },
      { kind: 'loop', file: 'buff-prize', label: 'In the film', text: 'Behind the prize frame', half: true, alt: 'Prize frame: Win Big, the MSI laptop and blue confetti that builds a square portal in the corner.' },
    ] },
  { id: 'coin', num: 'Cinema 4D', title: 'The BUFF coin',
    text: 'Modelled from BUFF’s coin artwork. The same coin is used for the flying points and for the end card.',
    tiles: [
      { kind: 'loop', file: 'buff-3d-coin', label: 'Model', text: 'Cinema 4D and Redshift', half: true, alt: 'Grey 3D coin with the BUFF symbol and One Buff on the rim turns slowly.' },
      { kind: 'loop', file: 'buff-end', label: 'In the film', text: 'End card', half: true, alt: 'End card: Play Valorant. Earn points. Win big. The pastel BUFF coin turns next to the text, logos below.' },
    ] },
];

export const buff = {
  label: 'Case · Creative test',
  title: 'From #27 to #1 in 31 seconds.',
  seoTitle: 'BUFF Intel Gamer Days promo — Toli Herasymenko',
  description: 'A 31-second promo for BUFF, made as a creative test: leaderboard motion design in After Effects, 3D in Blender and Cinema 4D, and three AI-generated shots, shown step by step.',
  lead: 'A promo for BUFF, the app that rewards gamers with points, made as a creative test on the archived Intel Gamer Days 2024 campaign. One player climbs the UK leaderboard, and the winning row turns into the prize. This page shows how it was made: motion design, generated shots and 3D.',
  film: { src: '/work/buff/promo-16x9.mp4', poster: '/work/buff/promo-16x9.jpg', chip: 'Watch the film · 0:31', note: '31 s · sound on' },
  board: { label: 'Storyboard', title: 'Designed in Figma.', lead: 'Twelve scenes, built on BUFF’s brand kit and interface files. Six of the frames.' },
  motion: {
    label: 'Motion design', title: 'The climb is the main sequence.',
    lead: 'The points roll, the ranks change and the coin hits push the board. It is built from separate layers in After Effects with keyframes and expressions. There is no generative video in it.',
    main: { file: 'buff-climb', label: '0:10–0:18', text: 'From #27 to #1', alt: 'The lime YOU row climbs the UK leaderboard from rank 27 to rank 1 while the points roll up to 9.121, then Reach #1 lands.' },
    pair: [
      { file: 'buff-points', label: 'Points counter', text: 'Coins land in the row and the number rolls', alt: 'BUFF coins fly into the YOU row and the points roll up to 1.275.' },
      { file: 'buff-app', label: 'BUFF app window', text: 'The challenge, from BUFF’s interface files', alt: 'Coins fly into the BUFF challenge window under the line Every match counts.' },
    ],
  },
  ai: { label: 'Generative AI', title: 'Three generated shots.', lead: 'Only the player, the room and the ribbon of light are generated. The interface, text, logos and laptop are separate layers. The player is fictional.' },
  models: { label: '3D', title: 'Three models.', lead: 'Each model without colour, next to the same thing in the film. The room mock-ups are shown with the generated shots above.' },
  decisions: [
    ['One row carries the film', 'One player and one row from start to end. The #1 row turns into light, and the light opens the laptop.'],
    ['Points are coins', 'Points are shown as BUFF coins, so it is clear what moves the player up.'],
    ['Clear without sound', '“Play Valorant. Earn Points. Win Big.” is on screen within the first three seconds and returns on the end card.'],
    ['Timed to the music', 'The laptop lights up on the biggest hit of the track.'],
    ['An honest prize line', 'It says that the top player on the UK leaderboard wins. Nothing suggests that everybody does.'],
    ['Illustrative data', 'Nicknames, ranks and points were made up for the film.'],
  ] as [string, string][],
  credits: [
    ['Storyboard, design', 'Figma'],
    ['Edit, animation, compositing, sound placement', 'After Effects'],
    ['3D', 'Blender, Cinema 4D with Redshift'],
    ['AI images', 'Seedream 5.0 Pro'],
    ['AI video', 'Seedance 2.0 Fast, Kling 4.0'],
    ['AI assistant', 'Claude, under my direction: project organisation, file preparation and asset management'],
    ['Music', '“We’re the Future” (Instrumental) by Peter Spacey, Johnny K and Sapir Shoval, licensed through Artlist'],
    ['Gameplay', '“Omen Fastest Ace (Teleport Roll-out) Valorant Gameplay” by Red on YouTube, a stand-in for this test'],
    ['Brand files', 'BUFF, Intel and MSI: interface, coins, logos, confetti artwork and product photos, supplied for the test'],
  ] as [string, string][],
  ask: 'Need motion design, 3D and AI shots in one film?',
  subject: 'Project like the BUFF promo',
};
