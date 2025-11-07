module.exports = {
  meta: {
    title: "Vidal Press",
    description: "Blog pessoal de Dáviny Leticia Vidal sobre Desenvolvimento de Software, Engenharia de Dados e Tecnologia.",
    lang: "pt-br",
    siteUrl: "https://vidal.press/",
  },
  feed: { // used in feed.xml.njk
    subtitle: "Vidal Press",
    copyright: "Copyright © 2023 - 2025 Dáviny Leticia Vidal",
    filename: "atom.xml",
    path: "/atom.xml",
    id: "https://vidal.press/",
    authorName: "Dáviny Leticia Vidal",
    authorEmail: "hello@vidal.press"
  },
  hero: { // used in hero section of main page ie. index.html.njk
    title: "Dáviny Letícia Vidal",
    description: "Desenvolvedora Orientada a Dados | Engenharia de Dados | Tech Educator"
  }
}