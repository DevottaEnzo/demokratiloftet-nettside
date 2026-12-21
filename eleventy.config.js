// Eleventy-oppsett for Demokratiløftet.
// Kilde ligger i src/, ferdige sider bygges til dist/.
export default function (eleventyConfig) {
  // Kopier bilder og stilark rett over til dist/assets
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "dist" },
    htmlTemplateEngine: "njk",
  };
}
