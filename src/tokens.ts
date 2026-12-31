/**
 * 生成文件，勿手改：node scripts/generate-tokens.mjs
 * macOS 桌面密度 token（源头 design/token-source.json）。
 */

/** 浅色 token 值（桌面密度，正文 13px）。 */
export const macTokensLight = {
  "--ad-text-large-title": "700 26px/32px var(--ad-font)",
  "--ad-text-title1": "700 22px/26px var(--ad-font)",
  "--ad-text-title2": "700 17px/22px var(--ad-font)",
  "--ad-text-title3": "600 15px/20px var(--ad-font)",
  "--ad-text-headline": "700 13px/16px var(--ad-font)",
  "--ad-text-body": "400 13px/16px var(--ad-font)",
  "--ad-text-callout": "400 12px/15px var(--ad-font)",
  "--ad-text-subhead": "400 11px/14px var(--ad-font)",
  "--ad-text-footnote": "400 10px/13px var(--ad-font)",
  "--ad-text-caption1": "400 10px/13px var(--ad-font)",
  "--ad-text-caption2": "400 10px/13px var(--ad-font)",
  "--ad-label": "rgb(0 0 0 / 0.85)",
  "--ad-secondary-label": "rgb(0 0 0 / 0.5)",
  "--ad-tertiary-label": "rgb(0 0 0 / 0.25)",
  "--ad-quaternary-label": "rgb(0 0 0 / 0.1)",
  "--ad-separator": "rgb(60 60 67 / 0.29)",
  "--ad-background": "#ffffff",
  "--ad-grouped-background": "#ffffff",
  "--ad-mac-bordered-fill": "rgb(0 0 0 / 0.08)",
  "--ad-mac-bordered-clicked": "rgb(0 0 0 / 0.16)",
  "--ad-mac-bordered-disabled": "rgb(0 0 0 / 0.04)",
  "--ad-mac-track-off": "rgb(0 0 0 / 0.1)",
  "--ad-mac-field-bg": "#ffffff",
  "--ad-mac-field-border": "rgb(0 0 0 / 0.05)",
  "--ad-mac-form-separator": "rgb(0 0 0 / 0.05)",
  "--ad-mac-sidebar-selected": "rgb(0 0 0 / 0.055)",
  "--ad-mac-progress-track": "rgb(0 0 0 / 0.06)",
  "--ad-mac-menu-hover": "#0069f9",
  "--ad-mac-destructive-fill": "rgb(255 56 60 / 0.2)",
} as const;

/** 深色 token 值。 */
export const macTokensDark = {
  "--ad-label": "#ffffff",
  "--ad-secondary-label": "rgb(255 255 255 / 0.55)",
  "--ad-tertiary-label": "rgb(255 255 255 / 0.25)",
  "--ad-quaternary-label": "rgb(255 255 255 / 0.1)",
  "--ad-background": "#1e1e1e",
  "--ad-grouped-background": "#1e1e1e",
  "--ad-mac-bordered-fill": "rgb(255 255 255 / 0.07)",
  "--ad-mac-bordered-clicked": "rgb(255 255 255 / 0.16)",
  "--ad-mac-bordered-disabled": "rgb(255 255 255 / 0.04)",
  "--ad-mac-track-off": "rgb(255 255 255 / 0.1)",
  "--ad-mac-field-bg": "#1e1e1e",
  "--ad-mac-field-border": "rgb(255 255 255 / 0.04)",
  "--ad-mac-form-separator": "rgb(255 255 255 / 0.08)",
  "--ad-mac-sidebar-selected": "rgb(255 255 255 / 0.055)",
  "--ad-mac-progress-track": "rgb(255 255 255 / 0.06)",
  "--ad-mac-destructive-fill": "rgb(255 71 71 / 0.25)",
} as const;

/** token 名联合类型。 */
export type MacTokenName = keyof typeof macTokensLight;
