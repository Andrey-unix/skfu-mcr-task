// src/widgets/IpViewer/IpViewer.ts
var IpViewer = ({
  description = "\u0412\u0430\u0448 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0430\u0434\u0440\u0435\u0441 \u0432 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0435. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u0435\u0433\u043E \u0443 \u0441\u0435\u0440\u0432\u0438\u0441\u0430 ipify."
} = {}) => `
  <section class="ip-viewer" aria-labelledby="ip-viewer-title">
    <div class="ip-viewer__eyebrow">
      <span class="ip-viewer__pulse" aria-hidden="true"></span>
      \u0412\u0410\u0428 \u0421\u0415\u0422\u0415\u0412\u041E\u0419 \u0410\u0414\u0420\u0415\u0421
    </div>
    <h2 class="ip-viewer__title" id="ip-viewer-title">\u0423\u0437\u043D\u0430\u0439\u0442\u0435 \u0441\u0432\u043E\u0439 IP</h2>
    <p class="ip-viewer__description">${description}</p>

    <div class="ip-viewer__panel">
      <div class="ip-viewer__panel-top">
        <span class="ip-viewer__label">\u041F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u0439 IP-\u0430\u0434\u0440\u0435\u0441</span>
        <span class="ip-viewer__badge">IPIFY API</span>
      </div>
      <div
        class="ip-viewer__result"
        data-ip-result
        aria-live="polite"
        aria-atomic="true"
      >
        <span class="ip-viewer__placeholder">\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0438\u0436\u0435</span>
      </div>
      <div class="ip-viewer__panel-bottom">
        <span class="ip-viewer__lock" aria-hidden="true">\u2301</span>
        <span>\u0417\u0430\u043F\u0440\u043E\u0441 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E \u043F\u043E HTTPS</span>
      </div>
    </div>

    <button class="ip-viewer__button" type="button" data-ip-show>
      <span data-button-label>\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043C\u043E\u0439 IP</span>
      <span class="ip-viewer__button-icon" aria-hidden="true">\u2197</span>
    </button>
    <p class="ip-viewer__footnote">\u041C\u044B \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u043C \u0438 \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u043C \u0432\u0430\u0448 \u0430\u0434\u0440\u0435\u0441.</p>
  </section>
`;
var IpViewer_default = IpViewer;

// src/App.ts
var App = () => `
  <main class="app-shell">
    <header class="topbar">
      <a class="brand" href="./" aria-label="\u041C\u043E\u0439 IP \u2014 \u0433\u043B\u0430\u0432\u043D\u0430\u044F">
        <span class="brand__mark" aria-hidden="true">
          <svg viewBox="0 0 40 40" role="img">
            <circle cx="20" cy="20" r="14" />
            <path d="M6 20h28M20 6c5 4 7 9 7 14s-2 10-7 14c-5-4-7-9-7-14s2-10 7-14Z" />
            <circle class="brand__dot" cx="31" cy="9" r="4" />
          </svg>
        </span>
        <span class="brand__name">\u043C\u043E\u0439<span>IP</span></span>
      </a>
      <span class="topbar__tag">\u041F\u0420\u041E\u0421\u0422\u041E. \u0411\u042B\u0421\u0422\u0420\u041E. \u0411\u0415\u0421\u041F\u041B\u0410\u0422\u041D\u041E.</span>
    </header>

    <section class="hero" aria-label="\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 IP-\u0430\u0434\u0440\u0435\u0441\u0430">
      <div class="hero__content">
        <div class="hero__intro">
          <span class="hero__number">01 / NETWORK TOOL</span>
          <span class="hero__line" aria-hidden="true"></span>
          <span class="hero__caption">\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F</span>
        </div>
        ${IpViewer_default()}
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
        <span class="hero__coordinate hero__coordinate--top">56\xB057' N</span>
        <span class="hero__coordinate hero__coordinate--bottom">24\xB006' E</span>
        <span class="hero__star hero__star--one">\u2733</span>
        <span class="hero__star hero__star--two">\u2726</span>
      </div>
    </section>

    <footer class="footer">
      <span>\xA9 2026 \xB7 \u041C\u041E\u0419 IP</span>
      <span class="footer__status"><span></span> \u0421\u0415\u0420\u0412\u0418\u0421 \u0414\u041E\u0421\u0422\u0423\u041F\u0415\u041D</span>
      <span>\u0414\u0410\u041D\u041D\u042B\u0415 \u0427\u0415\u0420\u0415\u0417 IPIFY</span>
    </footer>
  </main>
`;
var App_default = App;

// src/shared/ui/Spinner/Spinner.ts
var Spinner = ({ label = "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C IP-\u0430\u0434\u0440\u0435\u0441" } = {}) => `
  <span class="spinner" role="status" aria-label="${label}">
    <span class="spinner__circle" aria-hidden="true"></span>
  </span>
`;
var Spinner_default = Spinner;

// src/entities/ip/api/getIpApi.ts
var IPIFY_URL = "https://api.ipify.org?format=json";
async function getIpApi(fetcher = fetch) {
  const response = await fetcher(IPIFY_URL, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store"
  });
  if (!response.ok) {
    throw new Error(`IP-\u0441\u0435\u0440\u0432\u0438\u0441 \u0432\u0435\u0440\u043D\u0443\u043B HTTP ${response.status}`);
  }
  const payload = await response.json();
  if (typeof payload !== "object" || payload === null || !("ip" in payload) || typeof payload.ip !== "string" || payload.ip.trim().length === 0) {
    throw new Error("IP-\u0441\u0435\u0440\u0432\u0438\u0441 \u0432\u0435\u0440\u043D\u0443\u043B \u043D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435");
  }
  return payload.ip.trim();
}

// src/index.ts
var ERROR_MESSAGE = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C IP-\u0430\u0434\u0440\u0435\u0441. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043A \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0443 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.";
function setupIpViewer(root) {
  const button = root.querySelector("[data-ip-show]");
  const buttonLabel = root.querySelector("[data-button-label]");
  const result = root.querySelector("[data-ip-result]");
  if (!button || !buttonLabel || !result) {
    return;
  }
  const initialButtonLabel = buttonLabel.textContent?.trim() || "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043C\u043E\u0439 IP";
  const setViewState = (state, message) => {
    result.classList.remove(
      "ip-viewer__result--loading",
      "ip-viewer__result--success",
      "ip-viewer__result--error"
    );
    switch (state) {
      case "loading":
        result.classList.add("ip-viewer__result--loading");
        result.innerHTML = Spinner_default({ label: "\u041F\u043E\u043B\u0443\u0447\u0430\u0435\u043C IP-\u0430\u0434\u0440\u0435\u0441" });
        break;
      case "success":
        result.classList.add("ip-viewer__result--success");
        result.textContent = message ?? "IP-\u0430\u0434\u0440\u0435\u0441 \u043F\u043E\u043B\u0443\u0447\u0435\u043D";
        break;
      case "error":
        result.classList.add("ip-viewer__result--error");
        result.textContent = message ?? ERROR_MESSAGE;
        break;
      default:
        result.textContent = message ?? "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0438\u0436\u0435";
    }
  };
  button.addEventListener("click", async () => {
    if (button.disabled) {
      return;
    }
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    buttonLabel.textContent = "\u041F\u043E\u043B\u0443\u0447\u0430\u0435\u043C IP\u2026";
    setViewState("loading");
    try {
      const ipAddress = await getIpApi();
      setViewState("success", ipAddress);
      buttonLabel.textContent = "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C IP";
    } catch (error) {
      console.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C IP-\u0430\u0434\u0440\u0435\u0441:", error);
      setViewState("error", ERROR_MESSAGE);
      buttonLabel.textContent = "\u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0441\u043D\u043E\u0432\u0430";
    } finally {
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }
  });
  buttonLabel.textContent = initialButtonLabel;
}
function render() {
  const appRoot = document.querySelector("#app");
  if (!appRoot) {
    return;
  }
  appRoot.innerHTML = App_default();
  setupIpViewer(appRoot);
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", render, { once: true });
} else {
  render();
}
