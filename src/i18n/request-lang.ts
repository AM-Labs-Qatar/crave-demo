import { cookies } from "next/headers";
import type { Lang } from "./lang";
import { LANG_COOKIE } from "./lang";

export async function requestLang(): Promise<Lang> {
  const jar = await cookies();
  return jar.get(LANG_COOKIE)?.value === "ar" ? "ar" : "en";
}
