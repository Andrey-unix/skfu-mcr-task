import type { Component } from "./shared/lib/components/types.js";
import IpViewer from "./widgets/IpViewer/IpViewer.js";

const App: Component = () => `
  <main class="app-shell">
    <header class="topbar">
      <a class="brand" href="./" aria-label="Мой IP — главная">
        <span class="brand__mark" aria-hidden="true">
          <svg viewBox="0 0 40 40" role="img">
            <circle cx="20" cy="20" r="14" />
            <path d="M6 20h28M20 6c5 4 7 9 7 14s-2 10-7 14c-5-4-7-9-7-14s2-10 7-14Z" />
            <circle class="brand__dot" cx="31" cy="9" r="4" />
          </svg>
        </span>
        <span class="brand__name">мой<span>IP</span></span>
      </a>
      <span class="topbar__tag">ПРОСТО. БЫСТРО. БЕСПЛАТНО.</span>
    </header>

    <section class="hero" aria-label="Проверка IP-адреса">
      <div class="hero__content">
        <div class="hero__intro">
          <span class="hero__number">01 / NETWORK TOOL</span>
          <span class="hero__line" aria-hidden="true"></span>
          <span class="hero__caption">Инструмент подключения</span>
        </div>
        ${IpViewer()}
      </div>
      <div class="hero__art" aria-hidden="true">
        <div class="orbit orbit--one"></div>
        <div class="orbit orbit--two"></div>
        <div class="orbit orbit--three"></div>
        <div class="globe">
          <div class="globe__latitude globe__latitude--one"></div>
          <div class="globe__latitude globe__latitude--two"></div>
          <div class="globe__longitude globe__longitude--one"></div>
          <div class="globe__longitude globe__longitude--two"></div>
          <span class="globe__shine"></span>
        </div>
        <span class="hero__coordinate hero__coordinate--top">56°57' N</span>
        <span class="hero__coordinate hero__coordinate--bottom">24°06' E</span>
        <span class="hero__star hero__star--one">✳</span>
        <span class="hero__star hero__star--two">✦</span>
      </div>
    </section>

    <footer class="footer">
      <span>© 2026 · МОЙ IP</span>
      <span class="footer__status"><span></span> СЕРВИС ДОСТУПЕН</span>
      <span>ДАННЫЕ ЧЕРЕЗ IPIFY</span>
    </footer>
  </main>
`;

export default App;
