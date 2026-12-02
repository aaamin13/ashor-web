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
  articles: { en: "Articles", bn: "লেখা" },
  feedback: { en: "Audience feedback", bn: "দর্শকের মতামত" },
  comingSoon: { en: "Coming soon.", bn: "শীঘ্রই আসছে।" },
  artistsTitle: { en: "Ashor Endorsed Artists", bn: "আসর-অনুমোদিত শিল্পী" },
  artistsIntro: {
    en: "The musicians who bring Ashor to life.",
    bn: "যাঁদের গানে আসর প্রাণ পায়।",
  },
  participated: { en: "Seasons", bn: "অংশগ্রহণ" },
  viewArtistProfile: { en: "View artist profile", bn: "শিল্পীর পরিচিতি দেখুন" },
  close: { en: "Close", bn: "বন্ধ করুন" },
  austinResidentSince: { en: "Austin resident since", bn: "অস্টিনে বসবাস শুরু" },
  performingSince: { en: "Performing since", bn: "পরিবেশনা শুরু" },
  favoriteGenre: { en: "Favorite genre", bn: "প্রিয় সংগীতধারা" },
  ashorExcitement: { en: "What excites me about Ashor", bn: "আসর নিয়ে আমার উচ্ছ্বাস" },
  videosTitle: { en: "Official Videos", bn: "অফিসিয়াল ভিডিও" },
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
  status: "past" | "upcoming";
  title: T;
  subtitle?: T;
  blurb: T;
};

export const seasons: Season[] = [
  {
    slug: "chhayachhondo",
    n: 1,
    img: "/images/s1.jpg",
    status: "past",
    title: { en: "Chhayachhondo", bn: "ছায়াছন্দ" },
    blurb: {
      en: "Season 1 — our first evening of Bangla songs. (Description to be added.)",
      bn: "সিজন ১ — বাংলা গানের আমাদের প্রথম সন্ধ্যা। (বিবরণ শীঘ্রই যোগ হবে।)",
    },
  },
  {
    slug: "jochhonabilash",
    n: 2,
    img: "/images/s2.png",
    status: "past",
    title: { en: "Jochhonabilash", bn: "জোছনাবিলাস" },
    blurb: {
      en: "Season 2 — a moonlit celebration in song. (Description to be added.)",
      bn: "সিজন ২ — গানে গানে জোছনার উৎসব। (বিবরণ শীঘ্রই যোগ হবে।)",
    },
  },
  {
    slug: "purbo-poshchim",
    n: 3,
    img: "/images/s3.png",
    status: "upcoming",
    title: { en: "Purbo-Poshchim", bn: "পূর্ব-পশ্চিম" },
    subtitle: {
      en: "Time, Music and Bangla",
      bn: "সময়, সংগীত আর বাংলা",
    },
    blurb: {
      en: "Season 3 — East and West, time, music and Bangla. Details and date to be announced.",
      bn: "সিজন ৩ — পূর্ব আর পশ্চিম; সময়, সংগীত আর বাংলা। তারিখ ও বিস্তারিত শীঘ্রই জানানো হবে।",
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
    name: { en: "Sudip Paul", bn: "Sudip Paul" },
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
    name: { en: "Anuj", bn: "Anuj" },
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
    name: { en: "Argha", bn: "Argha" },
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
    name: { en: "Farah Zia", bn: "Farah Zia" },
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
    name: { en: "Elham", bn: "Elham" },
    photo: "/images/Elham.png",
    photoPosition: "top",
    type: "Video",
    austinResidentSince: "2022",
    performingSince: "2010",
    favoriteGenre: "Bangla Pop",
    seasons: [2],
    blurb: "The mashup songs",
  },
  {
    name: { en: "Tausif", bn: "Tausif" },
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
    name: { en: "Humayra Afroze Luna", bn: "Humayra Afroze Luna" },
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
    name: { en: "Sumana", bn: "Sumana" },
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
    name: { en: "Mahbub", bn: "Mahbub" },
    photo: "/images/Mahbub.png",
    photoPosition: "top",
    type: "Vocal",
    austinResidentSince: "2020",
    performingSince: "200",
    favoriteGenre: "Soulful Melodies & Rock",
    seasons: [1, 2],
    blurb: "A shared energy where musicians celebrate sound, culture, and connection",
  },
  {
    name: { en: "Raka", bn: "Raka" },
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
    name: { en: "Shubho", bn: "Shubho" },
    photo: "/images/Shubho.png",
    photoPosition: "top",
    type: "Lights",
    austinResidentSince: "2017",
    favoriteGenre: "Folk",
    seasons: [1, 2, 3],
    blurb: "Building a major platform to promote Bangla songs and local talent",
  },
  {
    name: { en: "Tahsin", bn: "Tahsin" },
    photo: "/images/Tahsin.png",
    photoPosition: "top",
    type: "Script",
    austinResidentSince: "1996",
    favoriteGenre: "Global Sounds (specially by young artists)",
    seasons: [1, 2],
    blurb: "Watching friends collaborate and perform alongside new talents",
  },
  {
    name: { en: "Pritu", bn: "Pritu" },
    photo: "/images/Pritu.png",
    photoPosition: "top",
    type: "Vocal",
    seasons: [1],
  },
  {
    name: { en: "Riyan Khandker", bn: "Riyan Khandker" },
    photo: "/images/IMG_4971 - Riyan K.jpeg",
    type: "Vocals and Keyboard/Piano",
    austinResidentSince: "2003",
    performingSince: "2005",
    favoriteGenre: "R&B and Indie Pop",
    seasons: [2, 3],
    blurb: "It gives me the opportunity to continue expressing my passion and skills for music while connecting with my roots as a first-generation Bengali American.",
  },
  {
    name: { en: "Galib Hassan", bn: "Galib Hassan" },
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
    name: { en: "Soham Roy", bn: "Soham Roy" },
    photo: "/images/IMG-20261125-WA0001 - Soham Roy.jpg",
    type: "Instrument - flute",
    austinResidentSince: "2018",
    performingSince: "2007",
    favoriteGenre: "Semi-classical",
    seasons: [],
    blurb: "The high standard of performers and the musical storytelling methodology",
  },
  {
    name: { en: "Progga Chirontoni", bn: "Progga Chirontoni" },
    photo: "/images/Progga.jpeg",
    type: "Vocal",
    austinResidentSince: "2018",
    performingSince: "2002",
    favoriteGenre: "Semi-classical is my most favorite that blends classical with modern, followed by some country and folk.",
    seasons: [3],
    blurb: "I love how music and good artistry brings people together! Having grown up singing, I am excited to present a beautiful musical evening with all the talented musicians on stage and be part of a meaningful presentation of the music of Bangla.",
  },
  {
    name: { en: "Dolon", bn: "Dolon" },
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
    name: { en: "Sheikh Dina", bn: "Sheikh Dina" },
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
    name: { en: "Farah Amin", bn: "Farah Amin" },
    photo: "/images/IMG_9627 - Farah Amin.jpeg",
    type: "Host",
    austinResidentSince: "1997",
    performingSince: "1980",
    favoriteGenre: "Folk, modern",
    seasons: [1, 2, 3],
    blurb: "Seeing participants’ passion for music and the theme based program concept",
  },
  {
    name: { en: "Rana Parvez", bn: "Rana Parvez" },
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
    name: { en: "Rajesh Deb", bn: "Rajesh Deb" },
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
    name: { en: "Suma Barman", bn: "Suma Barman" },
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
    name: { en: "Subhojit Naha", bn: "Subhojit Naha" },
    photo: "/images/Shubhoit.jpeg",
    type: "Tabla and Bass",
    austinResidentSince: "",
    performingSince: "",
    favoriteGenre: "",
    seasons: [3],
  },
  {
    name: { en: "Midori", bn: "Midori" },
    photo: "/images/Midori.jpeg",
    type: "Vocal",
    austinResidentSince: "",
    performingSince: "",
    favoriteGenre: "",
    seasons: [1, 3],
  },
  {
    name: { en: "Aanik", bn: "Aanik" },
    photo: "/images/AAanik.jpg",
    photoPosition: "top",
    type: "Cello",
    austinResidentSince: "2010",
    performingSince: "2016",
    favoriteGenre: "All Good Music",
    seasons: [2, 3],
    blurb: "The unique experience of bringing the Cello into the world of Bangla music",
  },
  {
    name: { en: "Masud Khandker", bn: "Masud Khandker" },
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
    name: { en: "Pial", bn: "Pial" },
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
