---
id: 바닐라 CSS vs CSS 프레임워크
category: Web
tag:
  - CSS
title: 'Vanilla CSS vs. CSS Frameworks'
subTitle: 'Vanilla CSS vs. frameworks: key differences and tradeoffs'
author: Sean Lee
date: 'March 14, 2026'
readDuration: 8
thumbnail: /images/vanilacss_vs_framework_1.png
featured: true
---
<p>
        CSS is indispensable for making a web page look good. Where you used to have to write CSS by hand to style everything, modern development practice introduced CSS frameworks, and today they're used so widely they're basically the mainstream approach. Bootstrap, Tailwind CSS — names everyone's heard at least once — which says a lot about just how many people are using CSS frameworks.
      </p>
      <div class="Enhancement" data-align-center=>
        <div class="Enhancement-item">
          <figure class="Figure">
            <div class="Figure-media">
              <picture>
                <img class="Image" data-image-size="figureLarge" alt="monorepo_1.png" src=/images/vanilacss_vs_framework_1.png>
              </picture>
            </div>
            <div class="Figure-content">
              <figcaption class="Figure-caption">
                Vanilla CSS, Tailwind CSS, Bootstrap
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
      <h2>
        <p>What is a CSS framework?</p>
      </h2>
      <p>
        A CSS framework is a <b>pre-defined collection of CSS styles, layout rules, and classes</b> that lets web designers and developers build a site faster and more easily.
      </p>
      <p>
        CSS frameworks broadly split into two categories based on how you use them.
      </p>
      <ol>
        <li>
          Component-based: ships ready-made UI components
          <ul>
            <li>Examples: Bootstrap, Bulma</li>
          </ul>
        </li>
        <br>
        <li>
          Utility-first: you build up a design yourself by combining small, single-purpose style classes
          <ul>
            <li>Example: Tailwind CSS</li>
          </ul>
        </li>
      </ol>
      <br>
      <h2>
        <p>Bootstrap in practice</p>
      </h2>
      <p>
        Bootstrap is a component-based CSS framework that ships ready-made UI components. It's a bit like it hands you a component that's already decided "this is what a button looks like" or "this is the shape of a modal." Here's what Bootstrap code looks like.
      </p>
      <p>
        <b>Buttons</b>
      </p>
      <div class="CodeBlock">
        <div class="CodeBlock_header">
          <span>Bootstrap</span>
        </div>
        <pre><code class="code">&lt;!-- blue button --&gt;
&lt;button type="button" class="btn btn-primary">Save&lt;/button>

&lt;!-- red outline button -->
&lt;button type="button" class="btn btn-outline-danger">Delete&lt;/button>

&lt;!-- large yellow button -->
&lt;button type="button" class="btn btn-warning btn-lg">Log in&lt;/button></code></pre>
      </div>
      <p>
        <b>Card layout</b>
      </p>
      <div class="CodeBlock">
        <div class="CodeBlock_header">
          <span>Bootstrap</span>
        </div>
        <pre><code class="code">&lt;div class="card" style="width: 18rem;">
  &lt;img src="https://placeholder.com" class="card-img-top" alt="image">
  &lt;div class="card-body">
    &lt;h5 class="card-title">Bootstrap Card&lt;/h5>
    &lt;p class="card-text">Add a few classes and this box layout comes together instantly.&lt;/p>
    &lt;a href="#" class="btn btn-primary">Learn more&lt;/a>
  &lt;/div>
&lt;/div></code></pre>
      </div>
      <br>
      <h2>
        <p>Tailwind CSS in practice</p>
      </h2>
      <p>
        Tailwind CSS is a utility-first framework where you build a design yourself by combining small style classes. Instead of handing you a "button," Tailwind gives you atomic classes like "blue," "rounded corners," "shadow."
      </p>
      <p>
        <b>Buttons</b>
      </p>
      <div class="CodeBlock">
        <div class="CodeBlock_header">
          <span>Tailwind CSS</span>
        </div>
        <pre><code class="code">&lt;!-- blue, rounded corners, white text, darkens on hover -->
&lt;button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">
  Save
&lt;/button>

&lt;!-- red outline-only button -->
&lt;button class="bg-transparent hover:bg-red-500 text-red-700 font-semibold hover:text-white py-2 px-4 border border-red-500 hover:border-transparent rounded">
  Delete
&lt;/button></code></pre>
      </div>
      <p>
        <b>Card layout</b>
      </p>
      <div class="CodeBlock">
        <div class="CodeBlock_header">
          <span>Tailwind CSS</span>
        </div>
        <pre><code class="code">&lt;div class="max-w-sm rounded overflow-hidden shadow-lg bg-white border border-gray-200">
  &lt;img class="w-full" src="https://placeholder.com" alt="image">
  &lt;div class="px-6 py-4">
    &lt;div class="font-bold text-xl mb-2">Tailwind Card&lt;/div>
    &lt;p class="text-gray-700 text-base">
      The class list looks long, but you never have to open a separate CSS file — the whole design lives right here.
    &lt;/p>
  &lt;/div>
  &lt;div class="px-6 pt-4 pb-2">
    &lt;button class="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">Learn more&lt;/button>
  &lt;/div>
&lt;/div></code></pre>
      </div>
      <br>
      <h2>
        <p>Weighing the tradeoffs of CSS frameworks</p>
      </h2>
      <p>
        So is using a CSS framework unconditionally a good idea? Let's look at the tradeoffs, and how much freedom you give up varies between frameworks.
      </p>
      <p>
        <b>Main advantages</b>
      </p>
      <ul>
        <li><b>Faster development</b><br>
        Commonly used UI pieces — buttons, nav bars, cards — are already designed, so you just drop them in.</li>
        <li><b>Built-in responsive design</b><br>
        A grid system for complex layouts ships out of the box, so the page automatically adapts across mobile, tablet, and desktop.</li>
        <li><b>Consistency</b><br>
        When multiple developers collaborate, shared class names and rules keep the overall design style unified.</li>
      </ul>
      <p>
        <b>Downsides (things to consider)</b>
      </p>
      <ul>
        <li><b>Learning curve</b><br>
        Every framework has its own class names and conventions you need to learn from scratch.</li>
        <li><b>Sites start looking alike</b><br>
        Use a framework like Bootstrap as-is, and websites can end up looking pretty similar to each other.</li>
        <li><b>Bloated file size</b><br>
        Styles you're not even using get shipped anyway, which can hurt page load time.</li>
      </ul>
      <p>
        On top of that, I found myself wondering: "does using a CSS framework mean giving up the freedom you'd have with vanilla CSS?" With vanilla CSS, you're writing every last bit of it yourself, from 0 to 100, so naturally you can push CSS usage all the way to 100%. A CSS framework, on the other hand, is a secondary product built on top of CSS. So does that mean a framework can never get you to that same 100%?
      </p>
      <p>
        Looking into it, the answer turned out to be: <b>"it depends on the framework."</b> Let's take the two most widely used CSS frameworks in modern web dev, Bootstrap and Tailwind CSS, and compare them directly.
      </p>
      <p>
        As mentioned, Bootstrap is component-based. Since it hands you an already-finished product, its flexibility is relatively low. You can do minor customization (colors, sizing), but the underlying structure is rigid enough that a quick, careless implementation tends to end up with that unmistakable "Bootstrap look." And because Bootstrap's whole purpose is to provide a standardized mold, even a seasoned Bootstrap expert is structurally limited from ever reaching the full freedom of vanilla CSS.
      </p>
      <p>
        Tailwind CSS, on the other hand, hands you "ingredients" rather than a finished product — so its flexibility is nearly identical to writing vanilla CSS. In theory, vanilla CSS is maybe 0.1% more free (e.g. defining a brand-new property from scratch), but in practice, the values Tailwind CSS provides are enough to implement over 99% of any design.
      </p>
      <br>
      <h2>
        <p>Bonus: MUI (a React UI library)</p>
      </h2>
      <div class="Enhancement" data-align-center=>
        <div class="Enhancement-item">
          <figure class="Figure">
            <div class="Figure-media">
              <picture>
                <img class="Image" data-image-size="figureLarge" alt="monorepo_1.png" src=/images/vanilacss_vs_framework_2.jpeg>
              </picture>
            </div>
            <div class="Figure-content">
              <figcaption class="Figure-caption">
                MUI (a UI library built specifically for React)
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
      <p>
        Strictly speaking it's not a CSS framework, but MUI (formerly Material UI) gets used for a similar purpose. MUI is really more of a "UI component library" than a CSS framework, per se. Its main traits:
      </p>
      <ul>
        <li><b>Component-level</b>
        It doesn't just hand you a design (CSS) — you get a whole finished part, behavior (JS) included: a menu that opens on click, an input field's animation, and so on.</li>
        <li><b>React-only</b>
        MUI only runs in a React environment.</li>
        <li><b>Google's design philosophy</b>
        It's a code implementation of Google's "Material Design" guidelines, so it carries a very distinctly "Google-ish" feel.</li>
      </ul>
