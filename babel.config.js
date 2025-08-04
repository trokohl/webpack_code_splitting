module.exports = {
  presets: [
    [
      "@babel/preset-env",
      {
        corejs: {
          proposals: true,
          version: "3.22",
        },
        loose: true,
        useBuiltIns: "usage",
  
      },

    ],
    '@babel/preset-react',
    "@babel/preset-typescript",
  ],
};
