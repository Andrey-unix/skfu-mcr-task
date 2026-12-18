import type { Component } from "../../shared/lib/components/types.js";

interface IpViewerProps {
  description?: string;
}

const IpViewer: Component<IpViewerProps> = ({
  description = "Ваш внешний адрес в интернете. Нажмите кнопку, чтобы запросить его у сервиса ipify."
} = {}) => `
  <section class="ip-viewer" aria-labelledby="ip-viewer-title">
    <div class="ip-viewer__eyebrow">
      <span class="ip-viewer__pulse" aria-hidden="true"></span>
      ВАШ СЕТЕВОЙ АДРЕС
    </div>
    <h2 class="ip-viewer__title" id="ip-viewer-title">Узнайте свой IP</h2>
    <p class="ip-viewer__description">${description}</p>

    <div class="ip-viewer__panel">
      <div class="ip-viewer__panel-top">
        <span class="ip-viewer__label">Публичный IP-адрес</span>
        <span class="ip-viewer__badge">IPIFY API</span>
      </div>
      <div
        class="ip-viewer__result"
        data-ip-result
        aria-live="polite"
        aria-atomic="true"
      >
        <span class="ip-viewer__placeholder">Нажмите кнопку ниже</span>
      </div>
      <div class="ip-viewer__panel-bottom">
        <span class="ip-viewer__lock" aria-hidden="true">⌁</span>
        <span>Запрос выполняется безопасно по HTTPS</span>
      </div>
    </div>

    <button class="ip-viewer__button" type="button" data-ip-show>
      <span data-button-label>Показать мой IP</span>
      <span class="ip-viewer__button-icon" aria-hidden="true">↗</span>
    </button>
    <p class="ip-viewer__footnote">Мы не сохраняем и не передаём ваш адрес.</p>
  </section>
`;

export default IpViewer;
