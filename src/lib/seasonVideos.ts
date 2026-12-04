export type SeasonRecording = {
  title: string;
  clips?: { title: string; videoId: string }[];
};

export type SeasonVideoCollection = {
  playlistId: string;
  recordings: SeasonRecording[];
};

export const seasonVideos: Record<number, SeasonVideoCollection> = {
  1: {
    playlistId: "PL8huw9L-Yrf-wrAuu8EzwzZlcQ7YnQla7",
    recordings: [
      { title: "Dak Diyachen (Ami Cholte Pothe)", clips: [{ title: "Ami cholte pothay dudin thamilam", videoId: "gs6LNR3tGZg" }] },
      { title: "Ganer khatay Shorolipi", clips: [{ title: "Gaeneri Khatay shoro lipi leekhe", videoId: "TwzjodUbNUo" }] },
      { title: "prithibir jato sukh 1/2", clips: [{ title: "Pritihibir joto sukh joto bhalobasha", videoId: "q7nhrGlJE-4" }] },
      { title: "Hoyto Tomari Jonno", clips: [{ title: "Hoi to tomar jonno", videoId: "rkfJYtZknMg" }] },
      { title: "Alada Alada", clips: [{ title: "Ami abar klanto potho chari", videoId: "W4qZu8vSbBg" }] },
      { title: "Du mutho bikel", clips: [{ title: "Du Mutho Bikel", videoId: "8AMMSC9Muc4" }] },
      { title: "Ajke Na Hoy bhalobasho", clips: [{ title: "Modhuro aye nibire, ek kamray dojune", videoId: "YkiQQMukylU" }] },
      { title: "Ami to prem e porini", clips: [{ title: "Tausif", videoId: "BuW0zTfhbJk" }] },
      { title: "Hadi Medley", clips: [{ title: "Rana, Masud & Anuj", videoId: "T2_PwNyqHWA" }] },
      { title: "lukochuri lukochuri", clips: [{ title: "Luko churi luko churi golpo", videoId: "EAS7QnITxJo" }] },
      { title: "Ekhonto shomoy- qtq", clips: [{ title: "Ekhon to shomay bhalobasher", videoId: "CIibHAarvh4" }] },
      { title: "Pherari Mon 1/2", clips: [{ title: "Alo alo rong, rong kalo chad durejay", videoId: "IFd5VCpeLcc" }] },
      { title: "Bimurto Ei Ratri", clips: [{ title: "Bimutro ey ratri amar", videoId: "AlGgAMaUJI8" }] },
      { title: "Ei prithibir pore", clips: [{ title: "Aei pritibhir poray", videoId: "DpN0gCHv1gc" }] },
      { title: "Amar ei duti chokh", clips: [{ title: "Amari duti chokh pathor to noy", videoId: "5uiI5tKCPlo" }] },
      { title: "Sroat Piano Medley", clips: [{ title: "Sroat band artists - Galib, Farah, Masud, Pial", videoId: "LnE8Q3l3plU" }] },
      { title: "Chumki 1/2", clips: [{ title: "Chumi Choleche eka pothe", videoId: "t-_l6arIyaU" }] },
      { title: "Shada shada kala kala/Bhaj Kholo", clips: [{ title: "Tumi Bondhu kala pani", videoId: "CWrNUO_Q090" }] },
    ],
  },
  2: {
    playlistId: "PL8huw9L-Yrf9Okg9IgaK6EtRc1Je40VwN",
    recordings: [
      { title: "Hayre Manush", clips: [{ title: "Opening Song", videoId: "uC8BccwVu0o" }] },
      { title: "Jochona rate monta amar 1/4 + Majhrae Chand Jodi Alo 1/2", clips: [{ title: "Jochona Rate Monta Amar", videoId: "cm3UFmXGMUE" }] },
      { title: "Noy Thakle Aro Kichukhon", clips: [{ title: "Jotsna Bheja Eai rat", videoId: "-cTKaJ1l638" }] },
      { title: "Chand Dekhte Giye Ami", clips: [{ title: "Akash pane cheye cheye", videoId: "FhWMTcm8F3A" }] },
      { title: "Ghum ghum chand jhikimiki tara/Nishi Raat Baka Chand (0.5 + 0.5)", clips: [{ title: "Ghum Ghum Chand", videoId: "4eW4HW1pMJo" }] },
      { title: "O chand shamle rakho Jochonake", clips: [{ title: "O Chad Shamle Rakho Jochonake", videoId: "CO1jOh5Eo0k" }] },
      { title: "Moonriver + Emon ekta shomoy chilo", clips: [{ title: "Moon River", videoId: "LFOCdjX5diU" }, { title: "Emon ekta shomoy chilo", videoId: "_3PKJOPunX4" }] },
      { title: "Tumi Ele Paye Paye 1/2", clips: [{ title: "Tumi ela paye pay", videoId: "Gas6jHmsWJM" }] },
      { title: "Ei mom jochonay", clips: [{ title: "Eie Mon Jochonai", videoId: "SNRllww0clA" }] },
      { title: "Ei Rupali Chande", clips: [{ title: "Eei rupali chade", videoId: "O00CwdL1z2w" }] },
      { title: "Moulik - jochhonao to phire ashe", clips: [{ title: "Original song of Galib & team", videoId: "P7jsJyzcPPE" }] },
      { title: "Chaitali chandni rate", clips: [{ title: "Choitali Chadni Raate", videoId: "mEQO9umoL6E" }] },
      { title: "Shei Rate Raat Chilo", clips: [{ title: "Shei Rate Raat Chilo", videoId: "ST_R7I5zUMg" }] },
      { title: "Aj jochona rate", clips: [{ title: "Aj Jotsna rate shobai geche bonay", videoId: "lPejzhWY7p8" }] },
      { title: "Odbhut Shei Cheleti", clips: [{ title: "a band song by Ashor team", videoId: "guPg1IoOPno" }] },
      { title: "Shomoy Gele + Chader Gaye Chand Legeche", clips: [{ title: "Lalon song Amaboshay purnima hoy", videoId: "Ba6HKky16UA" }] },
      { title: "Channiposhor Raate", clips: [{ title: "Channiposhor Raite", videoId: "s_3L2-xHm_Y" }] },
      { title: "Bappa Medley (Shamne Tomar, Chandkeo Irsha Kori, Adhare Jochna Hoye, Jochhna Bihar)", clips: [{ title: "Adhare Jochna Hoeye", videoId: "sGyb-17RF3o" }] },
      { title: "Jochona koreche ari + Piya Bholo Obhiman", clips: [{ title: "Jochona Koreche Aari", videoId: "ymKjuSTnctg" }] },
      { title: "Jochona - Aditarians", clips: [{ title: "Bahere Ora Jochona, Tari preme", videoId: "R8C79HwqCBo" }] },
      { title: "Chole Jabi Sharthopor - 1/2 /Mash Up/Shundoritoma amar 1/2", clips: [{ title: "Shartopor", videoId: "mVvwhBniDfE" }] },
      { title: "Pitha Puli Khaite 1/2 & Nishite Jaiyo Fulobone 1/2", clips: [{ title: "Biyan Bela Lage Bhalo Pitha Puli Khaite", videoId: "DJmKvw88Pj0" }] },
    ],
  },
};
