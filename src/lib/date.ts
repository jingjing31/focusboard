/** 返回本地日期 key，格式 YYYY-MM-DD，如 "2026-05-23" */
export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** 将 ISO 字符串转为本地日期 key */
export function getLocalDateKeyFromISO(isoString: string): string {
  try {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return "";
    return getLocalDateKey(d);
  } catch {
    return "";
  }
}

/** 判断 ISO 字符串是否属于用户本地今天。非法输入安全返回 false */
export function isToday(isoString: string): boolean {
  const key = getLocalDateKeyFromISO(isoString);
  return key !== "" && key === getLocalDateKey();
}

/** 返回最近 days 天的日期列表（从旧到新），最后一项为今天 */
export function getPastDaysRange(days: number): { dateKey: string; label: string }[] {
  const result: { dateKey: string; label: string }[] = [];
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateKey = getLocalDateKey(d);
    const month = d.getMonth() + 1;
    const day = d.getDate();
    const label = i === 0 ? "今天" : `${month}/${day}`;
    result.push({ dateKey, label });
  }

  return result;
}
