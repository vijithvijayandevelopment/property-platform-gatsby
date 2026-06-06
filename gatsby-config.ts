require("dotenv").config({ path: ".env.development" });

import { GatsbyConfig } from 'gatsby';

const config: GatsbyConfig = {
  siteMetadata: {
    title: "Property Platform",
    description: "Find your dream property",
    siteUrl: "http://localhost:8083",
  },
  plugins: [
    {
      resolve: "gatsby-source-wordpress",
      options: {
        url: "http://localhost:8080/graphql",
        schema: {
          perPage: 20,
          requestConcurrency: 5,
          previewRequestConcurrency: 3,
        },
        type: {
          Property: {
            limit: 50,
          },
        },
      },
    },
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
  ],
};

export default config;