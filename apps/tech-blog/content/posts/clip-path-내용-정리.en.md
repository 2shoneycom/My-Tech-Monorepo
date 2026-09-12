---
id: clip-path 내용 정리
category: Web
tag:
  - CSS
title: 'clip-path: Notes'
subTitle: Notes on CSS's clip-path property for clipping elements into custom shapes
author: Sean Lee
date: 'March 3, 2026'
readDuration: 5
thumbnail: /images/clip-path_1.png
---
<p>
        By default, an HTML element's shape is a plain rectangle. But real websites often need circles, diamonds, hexagons, and all sorts of other shapes. That's where the clip-path property comes in.
      </p>
      <h2>
        <p>Basic syntax and examples</p>
      </h2>
      <p>
        The basic usage of the clip-path property looks like this.
      </p>
      <div class="CodeBlock">
        <div class="CodeBlock_header">
          <span>CSS</span>
        </div>
        <pre><code class="code">/* examples */
clip-path: circle(40%);
clip-path: ellipse(130px 140px at 10% 20%);
clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
clip-path: path("M 0 200 L 0,75 A 5,5 0,0,1 150,75 L 200 200 z");
clip-path: rect(5px 145px 160px 5px round 20%);
clip-path: xywh(0 5px 100% 75% round 15% 0);</code></pre>
      </div>
      <div class="Enhancement" data-align-center=>
        <div class="Enhancement-item">
          <figure class="Figure">
            <div class="Figure-media">
              <picture>
                <img class="Image" data-image-size="figureLarge" alt="monorepo_1.png" src=/images/clip-path_1.png>
              </picture>
            </div>
            <div class="Figure-content">
              <figcaption class="Figure-caption">
                Result of the code above
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
