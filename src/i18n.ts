/** 英文文案字典，作为所有本地化键的单一来源。 */
const en = {
  clear: "Clear",
  close: "Close",
  back: "Back",
  search: "Search",
  cancel: "Cancel",
  toolbars: "Toolbars",
  tabBars: "Tab Bars",
  decrement: "Decrement",
  increment: "Increment",
  pageOf: "Page {page} of {total}",
  eyedropper: "Eyedropper",
  colorPickerMode: "Color picker mode",
  colorGrid: "Grid",
  spectrum: "Spectrum",
  opacity: "Opacity",
  opacityPercent: "Opacity percent",
  addColor: "Add color",
  colors: "Colors",
  grid: "Grid",
  sliders: "Sliders",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  hour: "Hour",
  minute: "Minute",
  amOrPm: "AM or PM",
  dateAndTimePicker: "Date and time picker",
  time: "Time",
  keyboard: "Keyboard",
  shift: "Shift",
  deleteKey: "Delete",
  space: "Space",
  returnKey: "Return",
  emoji: "Emoji",
  dictation: "Dictation",
  faceId: "Face ID",
  faceIdSuccess: "Face ID success",
  iphone: "iPhone",
} satisfies Record<string, string>;

/** 所有支持的文案键名。 */
export type StringKey = keyof typeof en;

/** 简体中文文案字典，键名须与英文完全一致。 */
const zh: Record<StringKey, string> = {
  clear: "清除",
  close: "关闭",
  back: "返回",
  search: "搜索",
  cancel: "取消",
  toolbars: "工具栏",
  tabBars: "标签栏",
  decrement: "减少",
  increment: "增加",
  pageOf: "第 {page} 页，共 {total} 页",
  eyedropper: "吸管",
  colorPickerMode: "颜色选择器模式",
  colorGrid: "网格",
  spectrum: "光谱",
  opacity: "不透明度",
  opacityPercent: "不透明度百分比",
  addColor: "添加颜色",
  colors: "颜色",
  grid: "网格",
  sliders: "滑块",
  previousMonth: "上个月",
  nextMonth: "下个月",
  hour: "小时",
  minute: "分钟",
  amOrPm: "上午或下午",
  dateAndTimePicker: "日期和时间选择器",
  time: "时间",
  keyboard: "键盘",
  shift: "Shift",
  deleteKey: "删除",
  space: "空格",
  returnKey: "换行",
  emoji: "表情符号",
  dictation: "听写",
  faceId: "面容 ID",
  faceIdSuccess: "面容 ID 验证成功",
  iphone: "iPhone",
};

const monthFormatterCache = new Map<string, Intl.DateTimeFormat>();
const weekdayFormatterCache = new Map<string, Intl.DateTimeFormat>();

/** 读取当前文档语言，SSR 环境或未设置时回退为 "en"。 */
function currentLang(): string {
  if (typeof document === "undefined") {
    return "en";
  }
  return document.documentElement.lang.trim() || "en";
}

/** 按当前文档语言获取本地化文案，并替换 {name} 占位符。 */
export function t(
  key: StringKey,
  vars?: Record<string, string | number>,
): string {
  const isZh = currentLang().toLowerCase().startsWith("zh");
  const template = isZh ? zh[key] : en[key];
  if (!vars) {
    return template;
  }
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.prototype.hasOwnProperty.call(vars, name)
      ? String(vars[name])
      : match,
  );
}

/** 按当前文档语言返回指定月份（0 为一月）的完整名称。 */
export function monthName(monthIndex: number): string {
  const lang = currentLang();
  let formatter = monthFormatterCache.get(lang);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(lang, {
      month: "long",
      timeZone: "UTC",
    });
    monthFormatterCache.set(lang, formatter);
  }
  // 使用月中 UTC 日期，避免时区切换导致月份偏移。
  return formatter.format(new Date(Date.UTC(2024, monthIndex, 15)));
}

/** 按当前文档语言返回星期简称列表（周日为首项，共 7 项）；英文环境转为大写。 */
export function weekdayNames(): string[] {
  const lang = currentLang();
  let formatter = weekdayFormatterCache.get(lang);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(lang, {
      weekday: "short",
      timeZone: "UTC",
    });
    weekdayFormatterCache.set(lang, formatter);
  }
  const isEnglish = lang.toLowerCase().startsWith("en");
  // 2024-01-07 为周日，依次递增 7 天得到周日到周六。
  return Array.from({ length: 7 }, (_, index) => {
    const label = formatter.format(new Date(Date.UTC(2024, 0, 7 + index)));
    return isEnglish ? label.toUpperCase() : label;
  });
}
