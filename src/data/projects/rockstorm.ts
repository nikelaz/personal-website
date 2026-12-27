const shipDesign = {
  src: "/projects/rockstorm-ship-design.webp",
  alt: "Rockstorm's first spaceship design in Figma, shown as a blue ship with a yellow cockpit",
};

const rockstorm: Project = {
  slug: "rockstorm",
  name: "Rockstorm",
  shortDescription: "A 2D space combat game I'm designing and building from scratch with Odin and SDL3.",
  categories: ["Game Development", "Graphics"],
  technologies: ["Odin", "SDL3", "SDL_mixer", "Figma"],
  heroImage: shipDesign,
  screenshots: [shipDesign],
  featured: true,
  sections: [
    {
      heading: "Overview",
      body: [
        "Rockstorm is a work in progress. I'm designing its ships and world alongside the engine, which already handles windowing, input, and audio. I'm now exploring how to build a custom 2D renderer for the game's lighting and materials.",
        "Follow [Making Rockstorm](/series/rockstorm) for progress updates, design sessions, and recordings of the engine development.",
      ],
    },
  ],
  relatedVideos: ["YuE4lC47l54", "pXAEOVWDKHc"],
  ogImage: "og-rockstorm.webp",
};

export default rockstorm;
