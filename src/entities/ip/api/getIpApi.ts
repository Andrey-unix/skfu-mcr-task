export interface IpifyResponse {
  ip: string;
}

const IPIFY_URL = "https://api.ipify.org?format=json";

/** Получает внешний IP-адрес через публичный API ipify. */
export async function getIpApi(fetcher: typeof fetch = fetch): Promise<string> {
  const response = await fetcher(IPIFY_URL, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`IP-сервис вернул HTTP ${response.status}`);
  }

  const payload: unknown = await response.json();
  if (
    typeof payload !== "object" ||
    payload === null ||
    !("ip" in payload) ||
    typeof payload.ip !== "string" ||
    payload.ip.trim().length === 0
  ) {
    throw new Error("IP-сервис вернул некорректные данные");
  }

  return payload.ip.trim();
}
