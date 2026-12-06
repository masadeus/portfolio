This is Albert Mas UI/UX Design professional's portfolio.

This project was developed with HTML5, Sass, jQuery, TweenLite, and ScrollMagic.

Performance basics are covered: assets are minified into single CSS and JS files, and the images are optimized.

I would like to thank Bucky and Web Donut for saving me a bunch of time ;)

## Misc:

* Follow Bucky: [Twitter](https://twitter.com/BuckyMaler), [GitHub](https://github.com/BuckyMaler)
* Follow Web Donut: [Twitter](https://twitter.com/@thewebdonut), [Dribbble](https://dribbble.com/WebDonut)

## Reusable framed link

Use the `frame-button` class for a link styled like the supplied button graphic. Change the label and `href` as needed:

```html
<a class="frame-button" href="#case-study">
  <span>UX DESIGN</span>
  <svg viewBox="0 0 164 31" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d="M.5 6.5V30.5H158" fill="none" stroke="currentColor" />
    <rect x="6.5" y=".5" width="157" height="24" fill="white" stroke="currentColor" />
    <path d="M6.5 .5.5 7M6.5 24.5.5 30.5M163.5 24.5 157.5 30.5" fill="none" stroke="currentColor" />
  </svg>
</a>
```

The styles are in `assets/css/3-modules/_buttons.sass` and are included in `assets/css/main.css`.
