export type Lang = "en" | "bn";
export const LANGS: Lang[] = ["en", "bn"];
export const isLang = (l: string): l is Lang => l === "en" || l === "bn";

export type T = Record<Lang, string>;

export const SOCIAL = { facebook: "https://www.facebook.com/ashoratx/" };

export const ui = {
  nav: {
    home: { en: "Home", bn: "হোম" },
    seasons: { en: "Seasons", bn: "সিজন" },
    artists: { en: "Artists", bn: "শিল্পী" },
    videos: { en: "Videos", bn: "ভিডিও" },
    about: { en: "About", bn: "আমাদের কথা" },
  },
  tagline: {
    en: "Bangla music, live, in Austin.",
    bn: "অস্টিনে বাংলা গানের আসর।",
  },
  mission: {
    en: "Ashor is an Austin, Texas based music platform promoting Bangla music of every genre through live performances and theme-based shows, featuring mostly — but not only — Austin's own musicians.",
    bn: "আসর অস্টিন, টেক্সাসভিত্তিক একটি সংগীত প্ল্যাটফর্ম। আমরা লাইভ পরিবেশনা ও থিমভিত্তিক অনুষ্ঠানের মাধ্যমে সব ধারার বাংলা গানকে তুলে ধরি — প্রধানত অস্টিনের শিল্পীদের নিয়ে।",
  },
  whatWeDo: { en: "What we do", bn: "আমরা যা করি" },
  pillars: [
  {
      t: { en: "Bangla music of every genre", bn: "সব ধারার বাংলা গান" },
      d: {
        en: "Folk, Rabindrasangeet, Nazrulgeeti, adhunik, band and more — all in one evening.",
        bn: "লোকগান, রবীন্দ্রসংগীত, নজরুলগীতি, আধুনিক, ব্যান্ড — এক সন্ধ্যায় সবকিছু।",
      },
    },
    {
      t: { en: "Live performances", bn: "লাইভ পরিবেশনা" },
      d: {
        en: "Two hours of live music with a script, sometimes a sing-through storyline, and visuals for every song.",
        bn: "দুই ঘণ্টার লাইভ গান — স্ক্রিপ্ট, কখনো গল্পের মতো সাজানো, প্রতিটি গানের সাথে ভিজ্যুয়াল।",
      },
    },
    {
      t: { en: "Theme-based seasons", bn: "থিমভিত্তিক সিজন" },
      d: {
        en: "Every show is a “season” with its own theme, built around Austin's musicians.",
        bn: "প্রতিটি অনুষ্ঠান একেকটি “সিজন” — নিজস্ব থিম, অস্টিনের শিল্পীদের নিয়ে সাজানো।",
      },
    },
  ],
  viewSeason: { en: "View season", bn: "সিজন দেখুন" },
  allSeasons: { en: "All seasons", bn: "সব সিজন" },
  upcoming: { en: "Upcoming", bn: "আসছে" },
  past: { en: "Past season", bn: "অতীত সিজন" },
  seasonsIntro: {
    en: "Each Ashor show is a season — a distinct theme, a two-hour journey through Bangla songs.",
    bn: "আসরের প্রতিটি অনুষ্ঠান একেকটি সিজন — আলাদা থিম, দুই ঘণ্টার বাংলা গানের যাত্রা।",
  },
  gallery: { en: "Videos & photos", bn: "ভিডিও ও ছবি" },
  unofficialRecordings: { en: "Unofficial recordings. Official videos will be added when available.", bn: "অনানুষ্ঠানিক ভিডিও। অফিসিয়াল ভিডিও পাওয়া গেলে যোগ করা হবে।" },
  videoCredit: { en: "Video credit", bn: "ভিডিও কৃতজ্ঞতা" },
  watchFullPlaylist: { en: "Watch the full show playlist on YouTube", bn: "ইউটিউবে সম্পূর্ণ অনুষ্ঠানের প্লেলিস্ট দেখুন" },
  playlistIncludesMc: { en: "The full playlist includes introductions and MC segments.", bn: "সম্পূর্ণ প্লেলিস্টে সূচনা ও সঞ্চালনার অংশও রয়েছে।" },
  setList: { en: "Set list", bn: "গানের তালিকা" },
  unmatchedRecordings: { en: "Song links are added when the video title can be confidently matched. Some clips may cover only part of a medley.", bn: "ভিডিওর শিরোনামের সঙ্গে নিশ্চিতভাবে মিললে গানের লিংক যোগ করা হয়েছে। কিছু ভিডিওতে মেডলির শুধু একটি অংশ থাকতে পারে।" },
  watchClip: { en: "Watch", bn: "দেখুন" },
  videoNotMatched: { en: "Video not yet matched", bn: "ভিডিও এখনো নিশ্চিতভাবে মেলানো যায়নি" },
  articles: { en: "Articles", bn: "লেখা" },
  feedback: { en: "Audience feedback", bn: "দর্শকের মতামত" },
  comingSoon: { en: "Coming soon.", bn: "শীঘ্রই আসছে।" },
  artistsTitle: { en: "Ashor Endorsed Artists", bn: "আসর-অনুমোদিত শিল্পী" },
  artistsIntro: {
    en: "The musicians who bring Ashor to life.",
    bn: "যাঁদের গানে আসর প্রাণ পায়।",
  },
  participated: { en: "Seasons", bn: "অংশগ্রহণ" },
  filterArtists: { en: "Filter artists", bn: "শিল্পী ফিল্টার করুন" },
  filterBySeason: { en: "Filter by season", bn: "সিজন অনুযায়ী দেখুন" },
  filterByType: { en: "Filter by type", bn: "শিল্পীর ধরন অনুযায়ী দেখুন" },
  clearFilters: { en: "Clear filters", bn: "ফিল্টার মুছুন" },
  noArtistsForFilters: { en: "No artists match these filters.", bn: "এই ফিল্টারের সাথে মিলে এমন কোনো শিল্পী নেই।" },
  viewArtistProfile: { en: "View artist profile", bn: "শিল্পীর পরিচিতি দেখুন" },
  playbill: { en: "Digital playbill", bn: "ডিজিটাল অনুষ্ঠানপত্র" },
  playbillIntro: { en: "Meet the artists in this season. The playbill advances every 5 seconds.", bn: "এই সিজনের শিল্পীদের সঙ্গে পরিচিত হোন। অনুষ্ঠানপত্র প্রতি ৫ সেকেন্ডে এগিয়ে যাবে।" },
  playbillTitle: { en: "Meet the artists", bn: "শিল্পীদের পরিচিতি" },
  previousSlide: { en: "Previous slide", bn: "আগের স্লাইড" },
  nextSlide: { en: "Next slide", bn: "পরের স্লাইড" },
  pausePlaybill: { en: "Pause", bn: "বিরতি" },
  playPlaybill: { en: "Play", bn: "চালু করুন" },
  enterFullscreen: { en: "Fullscreen", bn: "পূর্ণ পর্দা" },
  exitFullscreen: { en: "Exit fullscreen", bn: "পূর্ণ পর্দা থেকে বের হন" },
  fullscreenError: { en: "Fullscreen is unavailable. You can still use the playbill on this page.", bn: "পূর্ণ পর্দা চালু করা যায়নি। এই পৃষ্ঠাতেই অনুষ্ঠানপত্র দেখতে পারবেন।" },
  slide: { en: "Slide", bn: "স্লাইড" },
  of: { en: "of", bn: "এর" },
  close: { en: "Close", bn: "বন্ধ করুন" },
  austinResidentSince: { en: "Austin resident since", bn: "অস্টিনে বসবাস শুরু" },
  performingSince: { en: "Performing since", bn: "পরিবেশনা শুরু" },
  favoriteGenre: { en: "Favorite genre", bn: "প্রিয় সংগীতধারা" },
  ashorExcitement: { en: "What excites me about Ashor", bn: "আসর নিয়ে আমার উচ্ছ্বাস" },
  videosTitle: { en: "Official Videos", bn: "অফিসিয়াল ভিডিও" },
  unofficialVideosTitle: { en: "Unofficial videos", bn: "অনানুষ্ঠানিক ভিডিও" },
  videosIntro: {
    en: "Ashor-approved videos will be linked here.",
    bn: "আসর-অনুমোদিত ভিডিওর লিংক এখানে থাকবে।",
  },
  aboutTitle: { en: "About Us", bn: "আমাদের কথা" },
  organizers: { en: "Organizers", bn: "আয়োজক" },
  contact: { en: "Contact", bn: "যোগাযোগ" },
  contactText: {
    en: "Message us on Facebook for questions, collaborations and updates.",
    bn: "প্রশ্ন, সহযোগিতা ও খবরের জন্য ফেসবুকে আমাদের মেসেজ করুন।",
  },
  messageUs: { en: "Message Ashor on Facebook", bn: "ফেসবুকে আসরকে মেসেজ করুন" },
  follow: { en: "Follow Ashor on Facebook", bn: "ফেসবুকে আসর" },
  rights: { en: "Ashor, Austin TX", bn: "আসর, অস্টিন টেক্সাস" },
  switchTo: { en: "বাংলা", bn: "English" },
};

export type Season = {
  slug: string;
  n: number;
  img: string;
  playbillTheme: "warm" | "moonlight" | "forest";
  status: "past" | "upcoming";
  title: T;
  subtitle?: T;
  blurb: T;
  date: string;
  dateLabel: T;
  time: T;
};

export const seasonVenue: T = {
  en: "St Philip's United Methodist Church, Round Rock",
  bn: "সেন্ট ফিলিপস ইউনাইটেড মেথডিস্ট চার্চ, রাউন্ড রক",
};

export const seasons: Season[] = [
  {
    slug: "chhayachhondo",
    n: 1,
    img: "/images/s1.jpg",
    playbillTheme: "warm",
    status: "past",
    title: { en: "Chhayachhondo", bn: "ছায়াছন্দ" },
    date: "2025-06-29",
    dateLabel: { en: "Sunday, June 29, 2025", bn: "রবিবার, ২৯ জুন ২০২৫" },
    time: { en: "5:00–7:00 p.m.", bn: "বিকেল ৫টা–সন্ধ্যা ৭টা" },
    blurb: {
      en: "Season 1 — our first evening of Bangla songs. (Description to be added.)",
      bn: "সিজন ১ — বাংলা গানের আমাদের প্রথম সন্ধ্যা। (বিবরণ শীঘ্রই যোগ হবে।)",
    },
  },
  {
    slug: "jochhonabilash",
    n: 2,
    img: "/images/s2.png",
    playbillTheme: "moonlight",
    status: "past",
    title: { en: "Jochhonabilash", bn: "জোছনাবিলাস" },
    date: "2026-01-31",
    dateLabel: { en: "Saturday, January 31, 2026", bn: "শনিবার, ৩১ জানুয়ারি ২০২৬" },
    time: { en: "5:00–7:00 p.m.", bn: "বিকেল ৫টা–সন্ধ্যা ৭টা" },
    blurb: {
      en: `Season 2 — As the world turns, the sun sets at the end of the day and darkness descends. In that darkness, the moon lights up the sky, taking a different shape each night. Its light is gentle enough to gaze upon; as the moon grows fuller, its soft silver light grows brighter, seeming to bathe everything around it. We call that spellbinding light jochhona, moonlight. The moon and its light soothe and comfort us, reminding us that we are not alone: the moon is with us, enveloping us in its tender glow.

For ages, people have marvelled at the moon! It has been a beloved, a rival, a scorched piece of bread, an uncle bearing a bindi, and Kajla Didi reciting rhymes. How many songs and poems, how much devotion, have been inspired by the moon and its light! Ashor's second season is dedicated to them. On Saturday, January 31, at five on a winter evening, we will gather again at the same auditorium to sing of the moon and its light.

You are all invited to our Jochhonabilash. See you there.`,
      bn: `সিজন ২ — পৃথিবীর নিয়মে দিনের শেষে সূর্য ডোবে; আঁধার নামে। সেই অন্ধকারে আকাশ আলো করে ওঠে চাঁদ। একেকদিন একেক রকম অবয়বে। চাঁদ অনেক কোমল - তার দিকে তাকানো যায়; যত পূর্ণ হয় - কোমল রুপোলি আলো আরও বেড়ে যায়, কেমন যেন ভাসিয়ে ফেলে চারদিক। ঘোর তৈরি করা সেই আলোকে আমরা বলি জোছনা। চাঁদ আর জোছনা - মানুষকে শান্ত করে; স্বস্তি দেয়; মানুষ বোঝে - সে একা নয় - চাঁদ আছে তার সঙ্গে জোছনার আদর নিয়ে।

যুগ যুগ ধরে সেই চাঁদকে নিয়ে মানুষের বিস্ময়! চাঁদ কখনো প্রেয়সী, কখনো প্রতিদ্বন্দ্বী, কখনো ঝলসানো রুটি, কখনো মামা - টিপ নিয়ে, কখনও শোলক বলা কাজলা দিদি। চাঁদ আর জোছনা নিয়ে কত কত গান, কবিতা - উপাসনা। আসরের দ্বিতীয় সিজন আমাদের - এই চাঁদ আর জোছনা নিয়েই। আসছে ৩১ শে জানুয়ারি, শনিবার, শীতের সন্ধ্যা পাঁচটায় একই অডিটোরিয়ামে আমরা আবার এক হবো - সেই জোছনার চাঁদ নিয়ে গান করতে।

আমাদের জোছনাবিলাসে নিমন্ত্রণ আপনাদের সবাইকে। দেখা হবে।`,
    },
  },
  {
    slug: "purbo-poshchim",
    n: 3,
    img: "/images/s3.png",
    playbillTheme: "forest",
    status: "upcoming",
    title: { en: "Purbo-Poshchim", bn: "পূর্ব-পশ্চিম" },
    date: "2026-12-04",
    dateLabel: { en: "Friday, December 4, 2026", bn: "শুক্রবার, ৪ ডিসেম্বর ২০২৬" },
    time: { en: "7:00–9:00 p.m.", bn: "সন্ধ্যা ৭টা–রাত ৯টা" },
    subtitle: {
      en: "Time, Music and Bangla",
      bn: "সময়, সংগীত আর বাংলা",
    },
    blurb: {
      en: `Season 3 — East and West: Time, Music and Bangla

What is Bangla, really? A language? A country? A people? A winding map with arms and legs spread out like a person, complete with the Chicken's Neck? Or an undivided region stretching from the Himalayas to the Sundarbans, with a scar of barbed wire down its middle after surgery? Whose Bangla is it?

And what is the sound of Bangla? Is it the melody of rural paths carried to Madison Square Garden by Ravi Shankar, Allauddin Ali Khan and Alla Rakha? The vehicle that made Rabindranath go viral—sorry, made him a world poet? Nazrul's joy of creation? The songs Salil Chowdhury left behind? The mass songs sung by a group of vocalists after Chorompotro on Swadhin Bangla Betar Kendra? The pianos, violins, harmoniums and guitars of Azad Rahman, Alauddin Ali, Khan Ata and Bulbul, from a poor country born through a river of blood? Or the raw voice of Azam Khan? The Bangla rock shaped by the distinctive voices of Ayub Bachchu, James, Miles and so many others? Or the songs of everyday life by Suman, Anjan and Nachiketa? Perhaps it is a few words written by an expatriate musician's unpractised hand, trying to capture a moment in classic rock?

Through songs, we will tell the story of this Bangla, following the passage of time through music's light and shadows. So many stories, so much sorrow, joy, anger, and so, so much love. All in Bangla.

See you at Ashor's third season, “Purbo-Poshchim”! Friday, December 4, at exactly 7 p.m., in the same auditorium, with friends of song both new and old. Everyone is invited.`,
      bn: `সিজন ৩ — পূর্ব পশ্চিম - সময়, সংগীত  আর বাংলা
আসলে বাংলাটা কি? একটা ভাষা? একটা দেশ? একটা জাতি? মানুষের মতো হাত পা ছড়ানো চিকেন নেক সহ একটা আঁকাবাঁকা মানচিত্র? নাকি হিমালয় থেকে সুন্দরবন ব্যাপ্ত একটা অবিখন্ড অঞ্চল - মাঝখান দিয়ে শল্য চিকিৎসার পর কাঁটাতারের দাগ? বাংলাটা কার?
বাংলার সুরটাই বা কি? ম্যাডিসন স্কয়ারে গার্ডেনে রবিশঙ্কর-আলাউদ্দিন আলী খাঁ আর আল্লা রাক্ষার মেঠোপথের মূর্ছনা? রবীন্দ্রনাথের ভাইরাল, থুক্কু, বিশ্বকবি হওয়ার বাহন? নজরুলের সৃষ্টিসুখের উল্লাস? সলিল চৌধুরীর ফেলে আসা গান? স্বাধীন বাংলা বেতার কেন্দ্রের চরমপত্রের পর - এক দল কণ্ঠশিল্পীর গণসংগীত? রক্ত গঙ্গায় জন্মে ওঠা দরিদ্র একটা দেশের কিছু আজাদ রহমান, আলাউদ্দিন আলী, খান আতা, বুলবুলের পিয়ানো, ভায়োলিন, হারমোনিয়াম আর গিটার? নাকি অমসৃণ কণ্ঠে গেয়ে ওঠা আজম খান? কিংবা আইয়ুব বাচ্চু, জেমস, মাইলস, আরো অনেকের নিজস্ব সত্ত্বায় গড়ে ওঠা বাংলা রক? নাকি সুমন অঞ্জন নচিকেতার জীবনমুখী গান? হয়তো প্রবাসী কোনো মিউজিশিয়ানের ক্ল্যাসিক রকে কোনো একটা সময়কে ধরে রাখার চেষ্টায় কাঁচা হাতে লেখা কোনো শব্দ মালা?
আমরা গানে গানে এই বাংলার গল্প বলবো - সময়ের হাত ধরে - সংগীতের আলো ছায়ায়। অনেক গল্প, অনেক কষ্ট, অনেক আনন্দ, অনেক ক্রোধ, আর অনেক অনেক ভালোবাসা। বাংলাতেই।
দেখা হবে আসরের তৃতীয় সিজন - “পূর্ব পশ্চিম” -এ! ডিসেম্বরের ৪ তারিখ, শুক্রবার, ঠিক সন্ধ্যা ৭টায়, একই অডিটোরিয়াম এ, নতুন আর পুরানো কিছু গানবন্ধুকে সাথে নিয়ে। সবাইকে নিমন্ত্রণ।`,
    },
  },
];

export type Artist = {
  name: T;
  photo?: string;
  photoPosition?: string;
  photoScale?: number;
  photoScaleOrigin?: string;
  type?: string;
  austinResidentSince?: string;
  performingSince?: string;
  favoriteGenre?: string;
  seasons: number[];
  blurb?: string;
  displayLast?: number;
};

// Form responses are shown as submitted in both languages until translations are available.
const artistProfiles: Artist[] = [
  {
    name: { en: "Sudip Paul", bn: "সুদীপ পাল" },
    photo: "/images/img_1_1714151623759 - Sudip Paul.jpg",
    photoPosition: "top",
    type: "Vocal",
    austinResidentSince: "2022",
    performingSince: "2021",
    favoriteGenre: "Folk",
    seasons: [3],
    blurb: "The care and love into making such an intricately planned musical program",
  },
   {
    name: { en: "Anuj", bn: "অনুজ" },
    photo: "/images/Anuj.png",
    photoPosition: "top",
    type: "Vocal",
    austinResidentSince: "2018",
    performingSince: "Age 8",
    favoriteGenre: "Classically-influenced compositions",
    seasons: [1, 2],
    blurb: "The musical 'Adda' and practicing with such talented musicians",
  },
  {
    name: { en: "Argha", bn: "অর্ঘ্য" },
    photo: "/images/Argha.jpg",
    photoPosition: "top",
    type: "Tabla & Drums",
    austinResidentSince: "2013",
    performingSince: "2015",
    favoriteGenre: "Hindustani Classical",
    seasons: [2],
    blurb: "Collaboration and pushing my limits to become a better performer",
  },
  {
    name: { en: "Farah Zia", bn: "ফারাহ জিয়া" },
    photo: "/images/Farah Zia.jpg",
    photoPosition: "top",
    type: "Vocal",
    austinResidentSince: "1990",
    performingSince: "Since childhood",
    favoriteGenre: "Adhunik, Nazrul, & Fusion",
    seasons: [1, 2],
    blurb: "The chance to hear beautiful voices and be part of such a talented group",
  },
  {
    name: { en: "Elham", bn: "এলহাম" },
    photo: "/images/Elham.png",
    photoPosition: "top",
    type: "Visuals",
    austinResidentSince: "2022",
    performingSince: "2010",
    favoriteGenre: "Bangla Pop",
    seasons: [2],
    blurb: "The mashup songs",
  },
  {
    name: { en: "Tulu", bn: "টুলু" },
    photo: "/images/Tulu.jpg",
    photoScale: 1.7,
    photoScaleOrigin: "center",
    type: "Visuals",
    austinResidentSince: "1995",
    seasons: [1],
  },
  {
    name: { en: "Tausif", bn: "তৌসিফ" },
    photo: "/images/Tausif.jpg",
    photoPosition: "top",
    type: "Vocal, Electric Guitar, Harmonica",
    austinResidentSince: "2021",
    performingSince: "2019",
    favoriteGenre: "Funk & Hard Rock",
    seasons: [1, 2],
    blurb: "Learning unfamiliar songs and rapidly improving my musicality.",
  },
  {
    name: { en: "Humayra Afroze Luna", bn: "হুমায়রা আফরোজ লুনা" },
    photo: "/images/Luna.jpg",
    photoPosition: "top",
    type: "Vocal",
    austinResidentSince: "2016",
    performingSince: "1996",
    favoriteGenre: "Golden Era of Bangla Music",
    seasons: [2],
    blurb: "A dedicated show for our community to perform with live music instead of karaoke",
  },
  {
    name: { en: "Sumana", bn: "সুমনা" },
    photo: "/images/Sumana.png",
    photoPosition: "top",
    type: "Vocal",
    austinResidentSince: "2020",
    performingSince: "Age 10",
    favoriteGenre: "Hindustani Classical",
    seasons: [2],
    blurb: "Bound together by a single love: the excitement lives in the name itself.",
  },
  {
    name: { en: "Mahbub", bn: "মাহবুব" },
    photo: "/images/Mahbub.png",
    photoPosition: "top",
    type: "Vocal",
    austinResidentSince: "2020",
    performingSince: "2000",
    favoriteGenre: "Soulful Melodies & Rock",
    seasons: [1, 2],
    blurb: "A shared energy where musicians celebrate sound, culture, and connection",
  },
  {
    name: { en: "Raka", bn: "রাকা" },
    photo: "/images/Raka.jpg",
    photoPosition: "top",
    type: "Vocal",
    austinResidentSince: "2008",
    performingSince: "Age 3",
    favoriteGenre: "Versatile (Classical to Modern)",
    seasons: [1, 2],
    blurb: "Pial Bhai’s experimentation with the arrangement - new vision and direction to a song/composition that makes the experience so much more meaningful and funs",
  },
  {
    name: { en: "Shubho", bn: "শুভ" },
    photo: "/images/Shubho.png",
    photoPosition: "top",
    type: "Lights",
    austinResidentSince: "2017",
    favoriteGenre: "Folk",
    seasons: [1, 2, 3],
    blurb: "Building a major platform to promote Bangla songs and local talent",
  },
  {
    name: { en: "Tahsin", bn: "তাহসিন" },
    photo: "/images/Tahsin.png",
    photoPosition: "top",
    type: "Script",
    austinResidentSince: "1996",
    favoriteGenre: "Global Sounds (specially by young artists)",
    seasons: [1, 2],
    blurb: "Watching friends collaborate and perform alongside new talents",
  },
  {
    name: { en: "Pritu", bn: "প্রিতু" },
    photo: "/images/Pritu.jpg",
    photoPosition: "top",
    type: "Vocal",
    austinResidentSince: "2000",
    performingSince: "2018",
    favoriteGenre: "Old melodies that carry nostalgia",
    blurb: "The unique aura of team Ashor",
    seasons: [1],
  },
  {
    name: { en: "Riyan Khandker", bn: "রিয়ান খন্দকার" },
    photo: "/images/IMG_4971 - Riyan K.jpeg",
    type: "Vocals and Keyboard/Piano",
    austinResidentSince: "2003",
    performingSince: "2005",
    favoriteGenre: "R&B and Indie Pop",
    seasons: [2, 3],
    blurb: "It gives me the opportunity to continue expressing my passion and skills for music while connecting with my roots as a first-generation Bengali American.",
  },
  {
    name: { en: "Galib Hassan", bn: "গালিব হাসান" },
    photo: "/images/PXL_20240629_234910729~2 (1) - Galib Hassan.jpg",
    photoPosition: "top",
    displayLast: 2,
    type: "Bass, Vocal",
    austinResidentSince: "1988",
    performingSince: "1989",
    favoriteGenre: "Ghazals",
    seasons: [1, 2, 3],
    blurb: "Seeing a new blend of artists working together for each performance.",
  },
  {
    name: { en: "Soham Roy", bn: "সোহম রায়" },
    photo: "/images/IMG-20261125-WA0001 - Soham Roy.jpg",
    type: "Instrument - flute",
    austinResidentSince: "2018",
    performingSince: "2007",
    favoriteGenre: "Semi-classical",
    seasons: [3],
    blurb: "The high standard of performers and the musical storytelling methodology",
  },
  {
    name: { en: "Nusha Tarannum", bn: "নুশা তারান্নুম" },
    photo: "/images/IMG_5916 - nusha tarannum.jpeg",
    photoScale: 1.5,
    photoScaleOrigin: "center",
    type: "Visuals",
    austinResidentSince: "2005",
    favoriteGenre: "RnB",
    seasons: [3],
    blurb: "I am doing the visuals so I am excited about how everything will come together!",
  },
  {
    name: { en: "Progga Chirontoni", bn: "প্রজ্ঞা চিরন্তনী" },
    photo: "/images/Progga.jpeg",
    type: "Vocal",
    austinResidentSince: "2018",
    performingSince: "2002",
    favoriteGenre: "Semi-classical is my most favorite that blends classical with modern, followed by some country and folk.",
    seasons: [3],
    blurb: "I love how music and good artistry brings people together! Having grown up singing, I am excited to present a beautiful musical evening with all the talented musicians on stage and be part of a meaningful presentation of the music of Bangla.",
  },
  {
    name: { en: "Dolon", bn: "দোলন" },
    photo: "/images/IMG_1124 - Dolon Darpan Mahmud.jpeg",
    photoPosition: "top",
    type: "Vocal",
    austinResidentSince: "2017",
    performingSince: "2020",
    favoriteGenre: "Semi Classical, Light Music, Melodic, Pop",
    seasons: [3],
    blurb: "I’m excited to work with all the amazing artists and musical genius’s on same stage.",
  },
  {
    name: { en: "Sheikh Dina", bn: "শেখ দিনা" },
    photo: "/images/8e7b27df-e397-44e3-a834-f6bbfd7a2bf8 - SHEIKH DINA.jpeg",
    photoPosition: "top",
    type: "Vocal",
    austinResidentSince: "Since 2024",
    performingSince: "Age of 13",
    favoriteGenre: "Folk",
    seasons: [2, 3],
    blurb: "First and foremost, bringing Bangla music to life abroad, with the right musical arrangements, talented musicians, and people who genuinely share the same passion, would have been almost impossible if I hadn’t seen Ashor.\nI’m truly grateful to have found a space where our music, culture, and creativity can come together and flourish. It takes a great initiative to bring people like us together and create opportunities to celebrate our roots through music.\n\nWhat a beautiful initiative, and what beautiful people behind it. ❤️",
  },
  {
    name: { en: "Farah Amin", bn: "ফারাহ আমিন" },
    photo: "/images/IMG_9627 - Farah Amin.jpeg",
    type: "Host",
    austinResidentSince: "1997",
    performingSince: "1980",
    favoriteGenre: "Folk, modern",
    seasons: [1, 2, 3],
    blurb: "Seeing participants’ passion for music and the theme based program concept",
  },
  {
    name: { en: "Rana Parvez", bn: "রানা পারভেজ" },
    photo: "/images/IMG_7610 - Rana Parvez.jpeg",
    photoPosition: "top",
    type: "Vocal",
    austinResidentSince: "2009",
    performingSince: "2021",
    favoriteGenre: "Rock",
    seasons: [1, 3],
    blurb: "Serving musicians who use their gifts to spread love, compassion, joy and connection throughout our communities.",
  },
  {
    name: { en: "Rajesh Deb", bn: "রাজেশ দেব" },
    photo: "/images/Raj.jpeg",
    photoPosition: "top",
    photoScale: 1.15,
    photoScaleOrigin: "top right",
    type: "Lead and back vocal",
    austinResidentSince: "2025",
    performingSince: "2026",
    favoriteGenre: "Band, Modern songs mostly, a little bit of Tagore songs",
    seasons: [2, 3],
    blurb: "I love the idea of presenting songs in a unique way instead of sticking to a traditional style of singing, like creating a mashup by blending multiple songs together. This year, I'm especially looking forward to exploring patriotic songs I don’t usually choose to sing, and working with talented musicians always brings new energy, creativity, and inspiration to the music.",
  },
  {
    name: { en: "Suma Barman", bn: "সুমা বর্মন" },
    photo: "/images/Suma.png",
    photoPosition: "top",
    photoScale: 1.15,
    photoScaleOrigin: "top right",
    type: "Vocal and Manjira Instrument",
    austinResidentSince: "2025",
    performingSince: "2026",
    favoriteGenre: "Modern classical song",
    seasons: [2,3],
    blurb: "I enjoy singing at Ashor because working with such talented musicians allows me to present my songs in a beautiful way. The show has clear themes, and they carefully choose songs that suit each singer's voice.",
  },
  {
    name: { en: "Subhajit Naha", bn: "শুভজিৎ নাহা" },
    photo: "/images/d6c7350b-51de-4022-8abd-9ab2f0c6671a - Subhajit Naha.jpeg",
    type: "Tabla and Bass",
    austinResidentSince: "2017",
    performingSince: "2010",
    favoriteGenre: "Progressive Rock",
    seasons: [3],
    blurb: "It’s this attention to detail that sets this event apart as the only community event in Austin that truly honors the nuances of musical arrangements",
  },
  {
    name: { en: "Zunaid Siddique", bn: "জুনায়েদ সিদ্দিক" },
    photo: "/images/216DC4C3-1BD8-4A16-894E-886F49894994 - Zunaid Siddique.JPG",
    photoPosition: "top",
    type: "Logistics",
    austinResidentSince: "2001",
    seasons: [3],
    blurb: "Great to see local talents performing at such a high standard",
  },
  {
    name: { en: "Midori", bn: "মিদোরি" },
    photo: "/images/Midori.jpeg",
    type: "Vocal",
    austinResidentSince: "",
    performingSince: "",
    favoriteGenre: "",
    seasons: [1, 3],
  },
  {
    name: { en: "Aanik", bn: "আনিক" },
    photo: "/images/AAanik.jpg",
    photoPosition: "top",
    type: "Cello",
    austinResidentSince: "2011",
    performingSince: "2016",
    favoriteGenre: "All Good Music",
    seasons: [2, 3],
    blurb: "The unique experience of bringing the Cello into the world of Bangla music",
  },
  {
    name: { en: "Masud Khandker", bn: "মাসুদ খন্দকার" },
    photo: "/images/Masud - Masud Khandker.JPEG",
    displayLast: 1,
    type: "Vocal",
    austinResidentSince: "1998",
    performingSince: "Since I was six years old",
    favoriteGenre: "Classic বাংলা আধুনিক গান",
    seasons: [1 , 2, 3],
    blurb: "Discovering and working with talented local artists (Austinites).",
  },
  {
    name: { en: "Pial", bn: "পিয়াল" },
    photo: "/images/8af33266-36bf-4ed3-8edd-3ffc09d8669a - Pial.jpeg",
    displayLast: 3,
    type: "কিছু পারি না",
    austinResidentSince: "2007",
    performingSince: "1981",
    favoriteGenre: "আমি সব খাই।",
    seasons: [1, 2, 3],
    blurb: "সৃষ্টি সুখের উল্লাস",
  },
];

export const artists = [...artistProfiles].sort((a, b) => {
  if (a.displayLast !== undefined || b.displayLast !== undefined) {
    return (a.displayLast ?? 0) - (b.displayLast ?? 0);
  }
  return a.name.en.localeCompare(b.name.en, "en");
});

export const organizers: { name: T; role: T }[] = [
  { name: { en: "Organizer Name", bn: "আয়োজকের নাম" }, role: { en: "Founder", bn: "প্রতিষ্ঠাতা" } },
];

export const officialVideos: { title: T; url: string }[] = [];
