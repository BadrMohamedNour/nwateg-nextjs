const path = require("path");
const allUrl = require("./settings/allUrl.json");

const nextTranslate = require("next-translate");

const withPlugins = require("next-compose-plugins");
const withLess = require("next-with-less");

const plugins = [[nextTranslate], [withLess]];

module.exports = withPlugins(plugins, {
  reactStrictMode: false,

  sassOptions: {
    includePaths: [path.join(__dirname, "styles")],
  },

  images: {
    domains: allUrl.imagesUrl,
  },

  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });

    return config;
  },
});
