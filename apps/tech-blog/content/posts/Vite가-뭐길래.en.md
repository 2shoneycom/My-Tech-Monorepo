---
id: Vite가 뭐길래
category: Developments
tag:
  - Web
  - Frontend
  - React
  - DevTool
title: What's the Deal with Vite?
subTitle: I thought CRA was just how you use React...
author: Sean Lee
date: 'April 18, 2026'
readDuration: 10
thumbnail: /images/vite_2.png
featured: true
---
<p>Out of nowhere, this error popped up while I was working with React.</p>
      <div class="Enhancement" data-align-center=>
        <div class="Enhancement-item">
          <figure class="Figure">
            <div class="Figure-media">
              <picture>
                <img class="Image" data-image-size="figureLarge" alt="monorepo_1.png" src=/images/vite_1.png>
              </picture>
            </div>
            <div class="Figure-content">
              <figcaption class="Figure-caption">
                A dependency issue while using CRA
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
      <p>
        I'd been working in plain JavaScript and had just introduced TypeScript, and it turned out TypeScript and react-scripts weren't compatible versions. More precisely: react-scripts couldn't keep up with the latest version of TypeScript.
      </p>
      <br>
      <h2>
        <p>What is react-scripts?</p>
      </h2>
      <p>
        react-scripts is the thing running the show behind Create React App (CRA). To spare users from dealing with complicated config, CRA bundled every tool needed for a build (Webpack, Babel, ESLint, etc.) into a single package called react-scripts. When you run npm start to fire up a dev server, react-scripts wakes up the Webpack inside it to run the server and transform your code.
      </p>
      <p>
        The error above was react-scripts saying it couldn't support the latest TypeScript version, typescript@6.0.2.
      </p>
      <br>
      <h2>
        <p>CRA is an old tool</p>
      </h2>
      <p>
        Create React App (CRA), built by Facebook's open-source team (the same team behind React), was released in July 2016. At launch, it was a genuinely groundbreaking tool that lowered the barrier to entry for React development. Before it, starting a React project meant configuring Webpack, Babel, test tooling, and more by hand — CRA let you spin up a React project with a single command instead.
      </p>
      <p>
        But CRA eventually ran into its limits. To make things convenient, react-scripts crammed in Webpack, Babel, and a pile of other tools — which meant that updating even one of those internal tools required re-checking compatibility across the whole system. That process started getting too heavy. On top of that, CRA lacked flexibility: even a small config tweak required running eject to pull every setting out into the open, and once you ejected, you lost CRA's convenient update path for good.
      </p>
      <p>
        Right around then, a new generation of tools showed up. Tools like Vite used modern browser features (native ESM) and a blazing-fast engine (esbuild) to run dozens of times faster than the Webpack-based CRA. Meanwhile, the React team started shifting focus away from being just a client-side-rendering UI library, pushing features like server-side rendering and server components. CRA, being focused solely on client-side rendering, hit a wall there too, and frameworks like Next.js and Remix naturally rose to fill the gap.
      </p>
      <p>
        <b>Too heavy, too slow, and out of step with where React was headed</b> — CRA effectively stopped receiving updates after react-scripts@5.0.1 in April 2022, its last real stable release. In early 2023, React's official docs dropped the line recommending CRA for new projects, pointing people toward frameworks like Next.js and Remix instead, and CRA quietly retired.
      </p>
      <br>
      <h2>
        <p>Vite, the perfect replacement for CRA</p>
      </h2>
      <div class="Enhancement" data-align-center=>
        <div class="Enhancement-item">
          <figure class="Figure">
            <div class="Figure-media">
              <picture>
                <img class="Image" data-image-size="figureLarge" alt="monorepo_1.png" src=/images/vite_2.png>
              </picture>
            </div>
            <div class="Figure-content">
              <figcaption class="Figure-caption">
                Vite and its creator, Evan You
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
      <p>
        Vite was created by Evan You, the creator of Vue.js, and released in April 2020. The name is French for "fast." Frustrated with how slow Webpack-based dev environments got as a project grew, he built Vite around native ESM — a modern browser feature — with the goal of "a dev server that starts instantly, even with thousands of files."
      </p>
      <p>
        Unlike CRA, which stuffs everything into one react-scripts package, Vite has a modular structure: a <b>lightweight core engine</b> that you snap plugins onto as needed. Vite is plugin-based, and the "parse React code" job that CRA's react-scripts used to handle is done by a separate plugin, @vitejs/plugin-react.
      </p>
      <table>
        <tr>
          <th>Feature</th><td>CRA (react-scripts)</td><td>Vite</td>
        </tr>
        <tr>
          <th>Core engine</th><td>Webpack (bundler)</td><td>Vite Core (drives the dev server and build pipeline)</td>
        </tr>
        <tr>
          <th>Compiler</th><td>Babel (JS/JSX transform)</td><td>esbuild (ultra-fast transform engine)</td>
        </tr>
        <tr>
          <th>React support</th><td>Built in (not configurable)</td><td>@vitejs/plugin-react (official plugin)</td>
        </tr>
        <tr>
          <th>Production build</th><td>Webpack</td><td>Rollup (optimized for deployment)</td>
        </tr>
      </table>
      <br>
      <p>
        The reason Vite is so dramatically faster than CRA comes down to a difference in engines. CRA's Webpack engine has to read every single file before it can even start the server. Vite, on the other hand, uses the ultra-fast esbuild engine plus the browser's native ESM to start the server first and transform files on demand as the browser requests them — which is why it stays consistently fast no matter how large the project gets.
      </p>
      <br>
      <h2>
        <p>Time to let CRA go</p>
      </h2>
      <p>
        When I first started with React, I learned that you install Node.js and run npx create-react-app, and I've been treating that as the fundamentals ever since. But now, for all the reasons above, even the people who built CRA are telling people not to use it — so I think it's time to let it go and give Vite or Next a try.
      </p>
