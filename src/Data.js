const Data = {
  WebsiteTitle: "SooNee | Korean Artist Lee Soon Hee",
  HeaderTitle: "SooNee",
  FooterText: `© ${new Date().getFullYear()} Lee Soon Hee (SooNee). All rights reserved.`,
  AboutEmail: "artistsoon@gmail.com",
  AboutEmailSubject: "Enquiry from your website",
  
  HomeIntro:
    "Lee Soon Hee, known as SooNee, is a South Korean artist who paints quiet, introspective figures in ink, coffee and acrylic on hanji, Korean mulberry paper.",
  HomeAwards: [
    { year: "2025", name: "Prix d'Excellence" },
    { year: "2024", name: "Prix du Public" },
    { year: "2022", name: "Prix de la Meilleure Artiste Globale" },
    { year: "2019", name: "Prix du Public" },
  ],

  CatalogueUrl: "https://online.flipbuilder.com/crart1004/sgal/",

  // Shown at the top of the Media page. The id is the last part of the YouTube link.
  Video: {
    youtubeId: "Tqqkm54Xvyg",
    title: "My mum became an artist in her fifties",
    description: "SooNee started painting seriously in her fifties, with no formal training and no contacts in the art world.",
    credit: "@tonoplast",
    creditUrl: "https://www.youtube.com/@tonoplast",
  },

  // Articles and Press Coverage
  Articles: [
    {
      title: "Light Beyond Silence: Catalogue Raisonné (2006–2026)",
      description: "Twenty years of SooNee's work in one 72-page catalogue: the “Her” series on hanji with ink, coffee and acrylic, a critique by Pierre Coureux (Président, Amitiés Internationales André Malraux), the artist's statement and full profile. Published 30 September 2026 (ISBN 979-11-221605-0-5). Read the full flipbook online.",
      category: "catalog",
      date: "2026-09-30",
      externalUrl: "https://online.flipbuilder.com/crart1004/sgal/"
    },
    {
      title: "Fondation Taylor Registration: Critical Essay",
      description: "Official critical essay for SooNee's registration with the Fondation Taylor in France, prepared by the AIAM Association under Pierre Coureux's direction for her lifetime membership application. Available in English, French and Korean.",
      category: "catalog",
      date: "2025-07-11",
      pdfs: [
        { language: "English", file: "Portrait d (Eng).pdf" },
        { language: "Français", file: "Portrait d (Fr).pdf" },
        { language: "한국어", file: "Portrait d (Kr).pdf" },
      ]
    },
    {
      title: "이순희 작가, 제140회 앙데팡당에서 대중인기상 수상",
      description: "Press coverage of SooNee receiving the Public Choice Award (대중인기상) at the 140th Salon des Indépendants, held in Paris from February 13-18, 2024. The article highlights her internationally recognised portrait work and her extensive exhibition career at home and abroad.",
      category: "press",
      date: "2024-04-04",
      externalUrl: "https://www.mhns.co.kr/news/articleView.html?idxno=580848"
    },
    {
      title: "이순희 작가, 프랑스 AIAM '2025 Prix d'Excellence' 수상",
      description: "Global Epic (글로벌에픽) reports on SooNee receiving the Prix d'Excellence at the AIAM ceremony during Art Capital 2025 in Paris, recognising her artistic excellence, consistent creative output, and international influence. It was her second consecutive honour from the European art world.",
      category: "press",
      date: "2025-04-23",
      externalUrl: "https://m.globalepic.co.kr/view.php?ud=202504231407173936cf2d78c68_29"
    }
  ],
};

export default Data;
