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

## Project background and press

WannaWork is a separate open-source initiative by Ilya Tataurov, drawing on his experience building portfolio websites through Portfollo, a commercial service. The following references concern that earlier work, not adoption of this toolkit.

- Independent coverage: [Unisender — interactive Yandex-inspired portfolio](https://www.unisender.com/ru/blog/news/paren-sdelal-idealnoe-rezyume-dlya-yandeksa-no-rabotat-tam-dazhe-ne-sobiralsya/). The article identifies Tataurov as Portfollo's founder and reports over 130,000 Threads views for the related portfolio campaign at publication.
- [Portfollo](https://portfollo.ru/) — commercial portfolio service.
- Founder-authored reading: [Portfolios beyond design](https://portfollo.ru/blog/portfolio-ne-dizaineru/) and [Turning referrals into orders through a portfolio link](https://portfollo.ru/blog/klienty-po-ssylke/).

These references establish the maintainer's domain experience; they do not establish users, downloads or external contributions for WannaWork.

## Showcase — earlier portfolio work

These public repositories illustrate the design and content patterns that informed WannaWork. They predate the open-source toolkit and are not evidence of its adoption.

| Example | What it illustrates |
| --- | --- |
| [Business-process consultant portfolio](https://github.com/wanna-work/vasilyeva_v) | Case-study structure, professional positioning and responsive presentation. |
| [SMM portfolio demonstration](https://github.com/wanna-work/alinasmm) | Editorial presentation for beauty and lifestyle marketing; explicitly uses demonstration data, not verified customer results. |

Only links to existing public repositories are included; no private client files are republished.
