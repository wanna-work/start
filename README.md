# WannaWork Portfolio Toolkit

An early-stage, dependency-free static portfolio generator for independent professionals and developers. It converts a JSON profile into a responsive standalone HTML document, without a proprietary hosting service or runtime framework.

## Browser studio

[Open the studio on GitHub Pages](https://wanna-work.github.io/start/toolkit/). Edit a profile, add projects, choose one of three themes, preview the result and download HTML or JSON. Profile data is processed locally in your browser.

## Quick start

Requires Node.js 22 or newer.

```sh
node toolkit/generate.mjs toolkit/example.json portfolio.html
node --test toolkit/render.test.mjs
```

Open portfolio.html in a browser. Edit the example JSON to customize the name, role, biography, contact URL and project cards. Deploy the generated HTML to any static host, including GitHub Pages.

The toolkit escapes user-supplied markup and allows only HTTP, HTTPS and mailto links. It does not collect data or require an API key.

The existing FAST.START landing page at the repository root is separate from the toolkit and is unchanged.

## Status

Initial implementation with browser editor. No adoption or external contributor claims are made. Planned improvements include additional layouts, localization, and browser-based accessibility testing.

## Contributing

See CONTRIBUTING.md. The new toolkit code is MIT-licensed; this does not grant rights to unrelated existing site assets or third-party material.
