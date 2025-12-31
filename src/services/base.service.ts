import {isServer} from "@tanstack/react-query";
import {UnexpectedContentError} from "@/lib/error-instances";

export const baseUrl = isServer
  ? "https://mixo-fe-backend-task.vercel.app/"
  : "/api";

export const fetcher = async <T>(url: string) => {
  const res = await fetch(`${baseUrl}${url}`);
  if (res.ok && res.status === 200) {
    return await safeJson<T>(res);
  }
  return null;
};

async function safeJson<T>(res: Response): Promise<T> {
  const contentType = res.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    throw new UnexpectedContentError("Response is not JSON");
  }
  return (await res.json()) as T;
}

export const sseEventStream = (
  url: string,
  {
    onOpen,
    onMessage,
    onClose,
    onError,
  }: {
    onOpen?: (e: Event) => void;
    onMessage?: (e: MessageEvent) => void;
    onClose?: (e: Event) => void;
    onError?: (e: Event) => void;
  },
) => {
  const eventSource = new EventSource(`${baseUrl}${url}`);

  eventSource.onopen = (e) => {
    onOpen?.(e);
  };
  eventSource.onmessage = (e) => {
    onMessage?.(e);
  };
  eventSource.onerror = (e) => {
    onError?.(e);
  };
  return {
    close: () => eventSource.close(),
    readyState: eventSource.readyState,
    addEventListener: eventSource.addEventListener.bind(eventSource),
    removeEventListener: eventSource.removeEventListener.bind(eventSource),
  };
};
