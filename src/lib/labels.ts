/** Strip emoji and variation selectors from labels shown in UI chrome. */
export function cleanLabel(value: string): string {
  return value
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}
