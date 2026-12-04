export type SeasonRecording = {
  title: string;
  titleBn: string;
  clips?: { title: string; titleBn: string; videoId: string }[];
};

export type SeasonVideoCollection = {
  playlistId: string;
  videoCredit?: string;
  recordings: SeasonRecording[];
};

export const seasonVideos: Record<number, SeasonVideoCollection> = {
  1: {
    playlistId: "PL8huw9L-Yrf-wrAuu8EzwzZlcQ7YnQla7",
    videoCredit: "Quamrul Mina",
    recordings: [
      { title: "Dak Diyachen (Ami Cholte Pothe)", titleBn: "ডাক দিয়াছেন (আমি চলতে পথে)", clips: [{ title: "Ami cholte pothay dudin thamilam", titleBn: "আমি চলতে পথে দুদিন থামিলাম", videoId: "gs6LNR3tGZg" }] },
      { title: "Ganer khatay Shorolipi", titleBn: "গানের খাতায় স্বরলিপি", clips: [{ title: "Gaeneri Khatay shoro lipi leekhe", titleBn: "গানেরই খাতায় স্বরলিপি লিখে", videoId: "TwzjodUbNUo" }] },
      { title: "prithibir jato sukh ", titleBn: "পৃথিবীর যত সুখ ", clips: [{ title: "Pritihibir joto sukh joto bhalobasha", titleBn: "পৃথিবীর যত সুখ যত ভালোবাসা", videoId: "q7nhrGlJE-4" }] },
      { title: "Hoyto Tomari Jonno", titleBn: "হয়তো তোমারি জন্য", clips: [{ title: "Hoi to tomar jonno", titleBn: "হয়তো তোমার জন্য", videoId: "rkfJYtZknMg" }] },
      { title: "Alada Alada", titleBn: "আলাদা আলাদা", clips: [{ title: "Ami abar klanto potho chari", titleBn: "আমি আবার ক্লান্ত পথচারী", videoId: "W4qZu8vSbBg" }] },
      { title: "Du mutho bikel", titleBn: "দু মুঠো বিকেল", clips: [{ title: "Du Mutho Bikel", titleBn: "দু মুঠো বিকেল", videoId: "8AMMSC9Muc4" }] },
      { title: "Ajke Na Hoy bhalobasho", titleBn: "আজকে না হয় ভালোবাসো", clips: [{ title: "Modhuro aye nibire, ek kamray dojune", titleBn: "মধুর এই নিবিড়ে, এক কামরায় দুজনে", videoId: "YkiQQMukylU" }] },
      { title: "Ami to prem e porini", titleBn: "আমি তো প্রেমে পড়িনি", clips: [{ title: "Tausif", titleBn: "তৌসিফ", videoId: "BuW0zTfhbJk" }] },
      { title: "Hadi Medley", titleBn: "হাদী মেডলি", clips: [{ title: "Rana, Masud & Anuj", titleBn: "রানা, মাসুদ ও অনুজ", videoId: "T2_PwNyqHWA" }] },
      { title: "lukochuri lukochuri", titleBn: "লুকোচুরি লুকোচুরি", clips: [{ title: "Luko churi luko churi golpo", titleBn: "লুকোচুরি লুকোচুরি গল্প", videoId: "EAS7QnITxJo" }] },
      { title: "Ekhonto shomoy", titleBn: "এখন তো সময় ", clips: [{ title: "Ekhon to shomay bhalobasher", titleBn: "এখন তো সময় ভালোবাসার", videoId: "CIibHAarvh4" }] },
      { title: "Pherari Mon ", titleBn: "ফেরারী মন ", clips: [{ title: "Alo alo rong, rong kalo chad durejay", titleBn: "আলো আলো রং, রং কালো চাঁদ দূরে যায়", videoId: "IFd5VCpeLcc" }] },
      { title: "Bimurto Ei Ratri", titleBn: "বিমূর্ত এই রাত্রি", clips: [{ title: "Bimutro ey ratri amar", titleBn: "বিমূর্ত এই রাত্রি আমার", videoId: "AlGgAMaUJI8" }] },
      { title: "Ei prithibir pore", titleBn: "এই পৃথিবীর পরে", clips: [{ title: "Aei pritibhir poray", titleBn: "এই পৃথিবীর পরে", videoId: "DpN0gCHv1gc" }] },
      { title: "Amar ei duti chokh", titleBn: "আমার এই দুটি চোখ", clips: [{ title: "Amari duti chokh pathor to noy", titleBn: "আমারই দুটি চোখ পাথর তো নয়", videoId: "5uiI5tKCPlo" }] },
      { title: "Sroat Piano Medley", titleBn: "স্রোত পিয়ানো মেডলি", clips: [{ title: "Sroat band artists - Galib, Farah, Masud, Pial", titleBn: "স্রোত ব্যান্ডের শিল্পী - গালিব, ফারাহ, মাসুদ, পিয়াল", videoId: "LnE8Q3l3plU" }] },
      { title: "Chumki ", titleBn: "চুমকি ", clips: [{ title: "Chumi Choleche eka pothe", titleBn: "চুমি চলেছে একা পথে", videoId: "t-_l6arIyaU" }] },
      { title: "Shada shada kala kala/Bhaj Kholo", titleBn: "সাদা সাদা কালা কালা / ভাঁজ খোলো", clips: [{ title: "Tumi Bondhu kala pani", titleBn: "তুমি বন্ধু কালা পানি", videoId: "CWrNUO_Q090" }] },
    ],
  },
  2: {
    playlistId: "PL8huw9L-Yrf9Okg9IgaK6EtRc1Je40VwN",
    videoCredit: "Quamrul Mina",
    recordings: [
      { title: "Hayre Manush", titleBn: "হায়রে মানুষ", clips: [{ title: "Opening Song", titleBn: "উদ্বোধনী গান", videoId: "uC8BccwVu0o" }] },
      { title: "Jochona rate monta amar + Majhrae Chand Jodi Alo ", titleBn: "জোছনা রাতে মনটা আমার + মাঝরাতে চাঁদ যদি আলো", clips: [{ title: "Jochona Rate Monta Amar", titleBn: "জোছনা রাতে মনটা আমার", videoId: "cm3UFmXGMUE" }] },
      { title: "Noy Thakle Aro Kichukhon", titleBn: "নয় থাকলে আরো কিছুক্ষণ", clips: [{ title: "Jotsna Bheja Eai rat", titleBn: "জোছনা ভেজা এই রাত", videoId: "-cTKaJ1l638" }] },
      { title: "Chand Dekhte Giye Ami", titleBn: "চাঁদ দেখতে গিয়ে আমি", clips: [{ title: "Akash pane cheye cheye", titleBn: "আকাশ পানে চেয়ে চেয়ে", videoId: "FhWMTcm8F3A" }] },
      { title: "Ghum ghum chand jhikimiki tara/Nishi Raat Baka Chand", titleBn: "ঘুম ঘুম চাঁদ ঝিকিমিকি তারা / নিশি রাত বাঁকা চাঁদ", clips: [{ title: "Ghum Ghum Chand", titleBn: "ঘুম ঘুম চাঁদ", videoId: "4eW4HW1pMJo" }] },
      { title: "O chand shamle rakho Jochonake", titleBn: "ও চাঁদ সামলে রাখো জোছনাকে", clips: [{ title: "O Chad Shamle Rakho Jochonake", titleBn: "ও চাঁদ সামলে রাখো জোছনাকে", videoId: "CO1jOh5Eo0k" }] },
      { title: "Moonriver + Emon ekta shomoy chilo", titleBn: "মুন রিভার + এমন একটা সময় ছিল", clips: [{ title: "Moon River", titleBn: "মুন রিভার", videoId: "LFOCdjX5diU" }, { title: "Emon ekta shomoy chilo", titleBn: "এমন একটা সময় ছিল", videoId: "_3PKJOPunX4" }] },
      { title: "Tumi Ele Paye Paye ", titleBn: "তুমি এলে পায়ে পায়ে", clips: [{ title: "Tumi ela paye pay", titleBn: "তুমি এলে পায়ে পায়ে", videoId: "Gas6jHmsWJM" }] },
      { title: "Ei mom jochonay", titleBn: "এই মম জোছনায়", clips: [{ title: "Eie Mon Jochonai", titleBn: "এই মন জোছনায়", videoId: "SNRllww0clA" }] },
      { title: "Ei Rupali Chande", titleBn: "এই রূপালি চাঁদে", clips: [{ title: "Eei rupali chade", titleBn: "এই রূপালি চাঁদে", videoId: "O00CwdL1z2w" }] },
      { title: "Moulik - jochhonao to phire ashe", titleBn: "মৌলিক - জোছনাও তো ফিরে আসে", clips: [{ title: "Original song of Galib & team", titleBn: "গালিব ও দলের মৌলিক গান", videoId: "P7jsJyzcPPE" }] },
      { title: "Chaitali chandni rate", titleBn: "চৈতালি চাঁদনি রাতে", clips: [{ title: "Choitali Chadni Raate", titleBn: "চৈতালি চাঁদনি রাতে", videoId: "mEQO9umoL6E" }] },
      { title: "Shei Rate Raat Chilo", titleBn: "সেই রাতে রাত ছিল", clips: [{ title: "Shei Rate Raat Chilo", titleBn: "সেই রাতে রাত ছিল", videoId: "ST_R7I5zUMg" }] },
      { title: "Aj jochona rate", titleBn: "আজ জোছনা রাতে", clips: [{ title: "Aj Jotsna rate shobai geche bonay", titleBn: "আজ জোছনা রাতে সবাই গেছে বনে", videoId: "lPejzhWY7p8" }] },
      { title: "Odbhut Shei Cheleti", titleBn: "অদ্ভুত সেই ছেলেটি", clips: [{ title: "a band song by Ashor team", titleBn: "আসর দলের ব্যান্ড গান", videoId: "guPg1IoOPno" }] },
      { title: "Shomoy Gele + Chader Gaye Chand Legeche", titleBn: "সময় গেলে + চাঁদের গায়ে চাঁদ লেগেছে", clips: [{ title: "Lalon song Amaboshay purnima hoy", titleBn: "লালনের গান অমাবস্যায় পূর্ণিমা হয়", videoId: "Ba6HKky16UA" }] },
      { title: "Channiposhor Raate", titleBn: "চান্নিপসার রাতে", clips: [{ title: "Channiposhor Raite", titleBn: "চান্নিপসার রাইতে", videoId: "s_3L2-xHm_Y" }] },
      { title: "Bappa Medley (Shamne Tomar, Chandkeo Irsha Kori, Adhare Jochna Hoye, Jochhna Bihar)", titleBn: "বাপ্পা মেডলি (সামনে তোমার, চাঁদকেও ঈর্ষা করি, আঁধারে জোছনা হয়ে, জোছনা বিহার)", clips: [{ title: "Bappa song - Pial & Anuj", titleBn: "বাপ্পার গান - পিয়াল ও অনুজ", videoId: "3xfnSMe1QwY" }, { title: "Adhare Jochna Hoeye", titleBn: "আঁধারে জোছনা হয়ে", videoId: "sGyb-17RF3o" }] },
      { title: "Jochona koreche ari + Piya Bholo Obhiman", titleBn: "জোছনা করেছে আড়ি + পিয়া ভোলো অভিমান", clips: [{ title: "Jochona Koreche Aari", titleBn: "জোছনা করেছে আড়ি", videoId: "ymKjuSTnctg" }] },
      { title: "Jochona - Aditarians", titleBn: "জোছনা - অ্যাডিটারিয়ানস", clips: [{ title: "Bahere Ora Jochona, Tari preme", titleBn: "বাহেরে ওরা জোছনা, তারই প্রেমে", videoId: "R8C79HwqCBo" }] },
      { title: "Chole Jabi Sharthopor  /Mash Up/Shundoritoma amar ", titleBn: "চলে যাবি স্বার্থপর / ম্যাশ আপ / সুন্দরীতমা আমার", clips: [{ title: "Shartopor", titleBn: "স্বার্থপর", videoId: "mVvwhBniDfE" }] },
      { title: "Pitha Puli Khaite  & Nishite Jaiyo Fulobone ", titleBn: "পিঠা পুলি খাইতে ও নিশিতে যাইও ফুলবনে", clips: [{ title: "Biyan Bela Lage Bhalo Pitha Puli Khaite", titleBn: "বিয়ান বেলা লাগে ভালো পিঠা পুলি খাইতে", videoId: "DJmKvw88Pj0" }] },
    ],
  },
};
