import App from "./App.js";
import Spinner from "./shared/ui/Spinner/Spinner.js";
import { getIpApi } from "./entities/ip/api/getIpApi.js";

const ERROR_MESSAGE =
  "Не удалось получить IP-адрес. Проверьте подключение к интернету и попробуйте ещё раз.";

type ViewState = "idle" | "loading" | "success" | "error";

function setupIpViewer(root: HTMLElement): void {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const buttonLabel = root.querySelector<HTMLElement>("[data-button-label]");
  const result = root.querySelector<HTMLElement>("[data-ip-result]");

  if (!button || !buttonLabel || !result) {
    return;
  }

  const initialButtonLabel = buttonLabel.textContent?.trim() || "Показать мой IP";

  const setViewState = (state: ViewState, message?: string): void => {
    result.classList.remove(
      "ip-viewer__result--loading",
      "ip-viewer__result--success",
      "ip-viewer__result--error"
    );

    switch (state) {
      case "loading":
        result.classList.add("ip-viewer__result--loading");
        result.innerHTML = Spinner({ label: "Получаем IP-адрес" });
        break;
      case "success":
        result.classList.add("ip-viewer__result--success");
        result.textContent = message ?? "IP-адрес получен";
        break;
      case "error":
        result.classList.add("ip-viewer__result--error");
        result.textContent = message ?? ERROR_MESSAGE;
        break;
      default:
        result.textContent = message ?? "Нажмите кнопку ниже";
    }
  };

  button.addEventListener("click", async (): Promise<void> => {
    if (button.disabled) {
      return;
    }

    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    buttonLabel.textContent = "Получаем IP…";
    setViewState("loading");

    try {
      const ipAddress = await getIpApi();
      setViewState("success", ipAddress);
      buttonLabel.textContent = "Обновить IP";
    } catch (error: unknown) {
      console.error("Не удалось загрузить IP-адрес:", error);
      setViewState("error", ERROR_MESSAGE);
      buttonLabel.textContent = "Попробовать снова";
    } finally {
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }
  });

  buttonLabel.textContent = initialButtonLabel;
}

function render(): void {
  const appRoot = document.querySelector<HTMLElement>("#app");
  if (!appRoot) {
    return;
  }

  appRoot.innerHTML = App();
  setupIpViewer(appRoot);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", render, { once: true });
} else {
  render();
}
