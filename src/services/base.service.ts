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
