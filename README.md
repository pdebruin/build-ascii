# build-ascii

A TypeScript console app that renders the Microsoft Build hero logo as colorful ASCII art. The pixel grid is extracted directly from the build.microsoft.com hero image -- 52 columns by 16 rows of true-color block characters, revealed row by row with a short delay.

## Requirements

- Node.js 18+ (ES2020 target)
- npm 9+
- A terminal with 24-bit (true color) support

## Build and run

```sh
cd src
npm install
npm run build
npm run start
```

![BUILD](./build-ascii.png)
