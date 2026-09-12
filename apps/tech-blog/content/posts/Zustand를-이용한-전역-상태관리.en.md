---
id: Zustand를 이용한 전역 상태관리
category: Web
tag:
  - Frontend
  - React
title: 'Zustand: Global State Management'
subTitle: Managing global state on the frontend with the Zustand library
author: Sean Lee
date: 'June 1, 2026'
readDuration: 10
thumbnail: /images/zustand_vs_props_comparison.png
featured: true
---
<p>When writing frontend code, data used across many components sometimes needs to be handled globally. React has several libraries for global state management — Zustand, Redux, Recoil, Jotai, and more — and this post focuses on Zustand.</p>
      <h2>
        <p>Why global state management?</p>
      </h2>
      <p>Say a single home page screen needs the logged-in user's info in the header, the sidebar, and the main content area.</p>
      <div class="CodeBlock">
        <div class="CodeBlock_header">
          <span>plain</span>
        </div>
        <pre><code class="code">App → Header → Nav → UserAvatar  (needs logged-in user info)
App → Sidebar → MenuItem          (needs logged-in user info)
App → MainContent → BookingWidget (needs logged-in user info)</code></pre>
      </div>
      <p>Without global state, passing this via props alone means threading it all the way down from App, a problem known as <b>props drilling</b>.</p>
      <p>With Zustand for global state instead, any component can pull it out directly, regardless of where it sits in the tree.</p>
      <div class="CodeBlock">
        <div class="CodeBlock_header">
          <span>plain</span>
        </div>
        <pre><code class="code">[authStore: {user, token}]  ← central store

Header → reads from authStore
Sidebar → reads from authStore
BookingWidget → reads from authStore</code></pre>
      </div>
      <div class="Enhancement" data-align-center=>
        <div class="Enhancement-item">
          <figure class="Figure">
            <div class="Figure-media">
              <picture>
                <img class="Image" data-image-size="figureLarge" alt="zustandImg1.png" src=/images/zustand_vs_props_comparison.png>
              </picture>
            </div>
            <div class="Figure-content">
              <figcaption class="Figure-caption">
                Props approach vs. Zustand approach
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
      <br>
      <h2>
        <p>Looking at the code</p>
      </h2>
      <p>Let's look at authStore.ts, which manages the user's auth info as global state. The code splits roughly into an interface section and an implementation/creation section.</p>
      <div class="CodeBlock">
        <div class="CodeBlock_header">
          <span>typescript</span>
        </div>
        <pre><code class="code">[Interface section]
interface AuthState {
    // shape of the state and functions (actions)
    ...
}

[Implementation/creation section]
export const useAuthStore = create&lt;AuthState>()(
  // implements AuthState while also creating the store instance
  ...
);</code></pre>
      </div>
      <br>
      <h2>
        <p>Looking at the code — the interface section</p>
      </h2>
      <p>The interface section is exactly what you'd expect from an interface in the usual class-abstraction sense. It declares the shape of the variables and functions the store will use ahead of time — the types of state values like user and accessToken, and the parameter types of functions like setAuth and isAuthenticated.</p>
      <p>Worth calling out: this isn't plain JavaScript. JavaScript is loosely typed and has no interface syntax at all — this is TypeScript.</p>
      <div class="CodeBlock">
        <div class="CodeBlock_header">
          <span>typescript</span>
        </div>
        <pre><code class="code">interface AuthState {
  user: User | null;
  accessToken: string | null;
  ...

  // Actions
  setAuth: (user: User, accessToken: string, refreshToken?: string) => void;
  setTokens: (accessToken: string, refreshToken?: string) => void;
  ...

  // Selectors
  isAuthenticated: () => boolean;
  isAdmin: () => boolean;
  ...
}</code></pre>
      </div>
      <p>A store's functions fall into two categories: Actions and Selectors. Think of them as setters and getters. On top of that, unlike a plain getter that just returns a value as-is, a selector <b>can transform the value</b> before returning it.</p>
      <br>
      <h2>
        <p>Looking at the code — the implementation/creation section</p>
      </h2>
      <p>This is where Zustand's create and persist really come into play. create is the function that builds the store. It's similar to React's useState (in terms of triggering re-renders), but it lives outside any component and can be used from anywhere. persist is a middleware that automatically saves the store's state to localStorage.</p>
      <div class="CodeBlock">
        <div class="CodeBlock_header">
          <span>typescript</span>
        </div>
        <pre><code class="code">export const useAuthStore = create&lt;AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      ...

      /**
       * Set auth info — called right after login/signup
       */
      setAuth: (user, accessToken, refreshToken) => {
        useBookingFlowStore.getState().reset();
        localStorage.setItem("accessToken", accessToken);
        set((prev) => ({
          user,
          accessToken,
          refreshToken: refreshToken ?? prev.refreshToken,
          error: null,
        }));
      },

      /**
       * Refresh only the tokens (for handling a refresh response) — keeps user info as-is
       */
      setTokens: (accessToken, refreshToken) => {
        localStorage.setItem("accessToken", accessToken);
        set((prev) => ({
          accessToken,
          refreshToken: refreshToken ?? prev.refreshToken,
        }));
      },

      ...

      isAuthenticated: () => !!get().accessToken,
      isAdmin: () => get().user?.role === "ADMIN",
      ...
    }),
    {
      name: "auth-storage",
      // fields to persist to localStorage
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
    },
  ),
);</code></pre>
      </div>
      <p>The implementation/creation section actually implements the variables and functions declared in the interface. You can see the variables being initialized and the functions being implemented here.</p>
      <br>
      <h2>
        <p>The create() function and the subscription-selector concept</p>
      </h2>
      <p>Calling create() implements the class and creates an instance in one step. To summarize:</p>
      <div class="CodeBlock">
        <div class="CodeBlock_header">
          <span>typescript</span>
        </div>
        <pre><code class="code">// In class-based terms, this would be two steps
class AuthStore implements AuthState { ... }  // define
const store = new AuthStore()                  // instantiate

// Zustand does it in one
export const useAuthStore = create&lt;AuthState>()( ... )
// implements AuthState and creates the store instance at the same time</code></pre>
      </div>
      <p>Also, what create&lt;AuthState>() returns isn't the store object itself, but the useAuthStore function. Its shape looks roughly like this:</p>
      <div class="CodeBlock">
        <div class="CodeBlock_header">
          <span>typescript</span>
        </div>
        <pre><code class="code">useAuthStore(selector: (state: AuthState) => T): T

function useAuthStore(selector) {
  const state = currentStoreState  // { user, accessToken, ... everything }
  return selector(state)           // returns only what the selector picks out
}</code></pre>
      </div>
      <p>This lets you pick out just the state value you need, which is what's meant by a subscription selector. When people say "selector," this is usually what they mean. With this pattern, a component doesn't subscribe to the whole store — only to the specific value it needs — so it only re-renders when that value changes, which is where the performance win comes from.</p>
      <div class="CodeBlock">
        <div class="CodeBlock_header">
          <span>typescript</span>
        </div>
        <pre><code class="code">const user = useAuthStore((state) => state.user);</code></pre>
      </div>
