This is Albert Mas UI/UX Design professional's portfolio.

This project was developed with HTML5, Sass, jQuery, TweenLite, and ScrollMagic.

Performance basics are covered: assets are minified into single CSS and JS files, and the images are optimized.

I would like to thank Bucky and Web Donut for saving me a bunch of time ;)

## Misc:

* Follow Bucky: [Twitter](https://twitter.com/BuckyMaler), [GitHub](https://github.com/BuckyMaler)
* Follow Web Donut: [Twitter](https://twitter.com/@thewebdonut), [Dribbble](https://dribbble.com/WebDonut)

## Local development

The VS Code `Watch Sass` task runs when this folder is opened. It watches `assets/css/main.sass` and its imported Sass files, then writes the compiled stylesheet to `assets/css/main.css`.

Use the VS Code Live Server extension's **Go Live** button to serve `index.html` and preview changes. Keep the Sass watcher running; Live Server will pick up the regenerated CSS. You can also start the watcher manually from the project root:

```sh
sass --watch --no-source-map assets/css/main.sass:assets/css/main.css
```
