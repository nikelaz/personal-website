// Each entry references a video in src/data/videos.ts by id; the date, summary
// and thumbnail come from there.
//
// Downloads: put files under public/series/rockstorm/<entry-slug>/ and link
// them with a root-relative href. "assets" downloads are listed under Assets,
// "code" downloads under Source Code, e.g.
//   { kind: "assets", label: "Day 1 assets", href: "/series/rockstorm/development-session-1/day-1-assets.zip", size: "12 MB" },
//   { kind: "code", label: "Source code (.zip)", href: "/series/rockstorm/development-session-1/source.zip", size: "2 MB" },
const rockstorm: Series = {
  slug: "rockstorm",
  name: "Making Rockstorm",
  shortDescription: "Designing and building a handmade space combat game from scratch with Odin and SDL.",
  description: [
    "Rockstorm is a handmade space combat game that I'm designing and building from scratch with Odin and SDL. The series documents the whole process across three tracks.",
    "The Main Series is short dev logs that summarize progress. Design Sessions are long-form recordings of drawing and designing the game's assets. Development Sessions are long-form recordings of writing the game's code.",
  ],
  entries: [
    {
      track: "episode",
      number: 1,
      title: "I'm Designing and Building a Handmade Game",
      videoId: "YuE4lC47l54",
    },
    {
      track: "episode",
      number: 2,
      title: "Research & Inspiration for My Space Game",
      videoId: "SIv3tzu3Qd8",
    },
    {
      track: "episode",
      number: 3,
      title: "Designing My Game: Story, Mechanics & World",
      videoId: "pxN0VFIy-rc",
    },
    {
      track: "episode",
      number: 4,
      title: "Building My Own Game Engine: The Renderer Challenge",
      videoId: "pXAEOVWDKHc",
    },
    {
      track: "design-session",
      number: 1,
      title: "Creating My First Game Asset in Figma",
      videoId: "RgBaJOxiBBA",
    },
    {
      track: "development-session",
      number: 1,
      title: "SDL Window, Renderer and Basic Application Layer",
      videoId: "1r1ChL56ahc",
      downloads: [
        { kind: "code", label: "Dev Session 1 source code (.zip)", href: "/series/rockstorm/development-session-1/rockstorm-dev-session-1.zip", size: "3 KB" },
      ],
    },
    {
      track: "development-session",
      number: 2,
      title: "Building a Platform Input System",
      videoId: "i6c9oPmxQoM",
      downloads: [
        { kind: "code", label: "Dev Session 2 source code (.zip)", href: "/series/rockstorm/development-session-2/rockstorm-dev-session-2.zip", size: "4 KB" },
      ],
    },
    {
      track: "development-session",
      number: 3,
      title: "Building a Game Input System and Key Bindings",
      videoId: "phmJ1a14lKE",
      downloads: [
        { kind: "code", label: "Dev Session 3 source code (.zip)", href: "/series/rockstorm/development-session-3/rockstorm-dev-session-3.zip", size: "5 KB" },
      ],
    },
    {
      track: "development-session",
      number: 4,
      title: "Abstracting SDL: Platform and Renderer Layers",
      videoId: "cUdJcBb81-o",
      downloads: [
        { kind: "code", label: "Dev Session 4 source code (.zip)", href: "/series/rockstorm/development-session-4/rockstorm-dev-session-4.zip", size: "9 KB" },
      ],
    },
    {
      track: "development-session",
      number: 5,
      title: "Building a Game Audio System with SDL_mixer",
      videoId: "eJAOKcv-Jxw",
      downloads: [
        { kind: "code", label: "Dev Session 5 source code (.zip)", href: "/series/rockstorm/development-session-5/rockstorm-dev-session-5.zip", size: "2.9 MB" },
      ],
    },
  ],
};

export default rockstorm;
