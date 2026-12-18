export interface IpApiResponse {
  ip: string;
}

const IPIFY_URL = "https://api.ipify.org?format=json";

function isIpApiResponse(value: unknown): value is IpApiResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "ip" in value &&
    typeof value.ip === "string" &&
    value.ip.trim().length > 0
  );
}

export async function getIpApi(fetcher: typeof fetch = fetch): Promise<IpApiResponse> {
  let response: Response;

  try {
    response = await fetcher(IPIFY_URL, {
      method: "GET",
      headers: { Accept: "application/json" }
    });
  } catch {
    throw new Error("Не удалось подключиться к сервису. Проверьте интернет и повторите попытку.");
  }

  if (!response.ok) {
    throw new Error("Сервис определения IP временно недоступен. Попробуйте позже.");
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("Сервис вернул некорректный ответ. Попробуйте ещё раз.");
  }

  if (!isIpApiResponse(payload)) {
    throw new Error("Не удалось распознать IP-адрес в ответе сервиса.");
  }

  return { ip: payload.ip.trim() };
}
