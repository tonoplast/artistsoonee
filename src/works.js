import works from "./content/works.json";

const fullImages = require.context("./assets/images_gallery", false, /\.jpg$/);
const thumbnails = require.context("./assets/images_gallery_thumbs", false, /\.jpg$/);

// works.json is written by update_website.py, newest first.
export const galleryWorks = works.map((work, index) => ({
  ...work,
  // Counted from the oldest, so adding a new painting keeps the existing numbers.
  position: `${works.length - index} / ${works.length}`,
  src: fullImages(`./${work.name}`),
  thumb: thumbnails(`./${work.name}`),
  alt: `Painting by SooNee, ${work.year}, no. ${parseInt(work.name, 10)}`,
}));

export const homeWorks = galleryWorks
  .filter((work) => work.home)
  .sort((a, b) => a.home - b.home);
