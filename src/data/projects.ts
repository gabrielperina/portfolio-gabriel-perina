import type { Project } from "@/types/project";

// Adicione novos projetos aqui. Os cards e as páginas individuais são gerados automaticamente.
export const projects: Project[] = [
  {
    slug: "movie-challenge",
    title: "Movie Challenge",
    description:
      "Uma experiência diária para quem ama cinema: descubra o filme por meio de imagens, pistas progressivas e tentativas limitadas.",
    image: "/images/movie-challenge-preview.webp",
    technologies: ["React", "TypeScript", "Cloudflare Workers", "Cloudflare D1", "TMDB API"],
    externalUrl: "https://movie-challenge.gabrielperina.workers.dev",
    featured: true,
    en: {
      description:
        "A daily experience for movie lovers: identify the film through images, progressive clues and limited attempts.",
    },
  },
];
