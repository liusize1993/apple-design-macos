import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { transform } from "esbuild";

// 备注: 29 个组件 + overlay + 主入口，全部作为库入口，共享 chunk，避免整库重复
const componentEntries: Record<string, string> = {
  "alert": "src/components/Alert.tsx",
  "badge": "src/components/Badge.tsx",
  "button": "src/components/Button.tsx",
  "checkbox": "src/components/Checkbox.tsx",
  "color-picker": "src/components/ColorPicker.tsx",
  "combo-box": "src/components/ComboBox.tsx",
  "date-time-picker": "src/components/DateTimePicker.tsx",
  "empty-state": "src/components/EmptyState.tsx",
  "layout": "src/components/Layout.tsx",
  "list": "src/components/List.tsx",
  "menu": "src/components/Menu.tsx",
  "notification": "src/components/Notification.tsx",
  "picker": "src/components/Picker.tsx",
  "pop-up-button": "src/components/PopUpButton.tsx",
  "popover": "src/components/Popover.tsx",
  "progress-indicator": "src/components/ProgressIndicator.tsx",
  "radio": "src/components/Radio.tsx",
  "search-field": "src/components/SearchField.tsx",
  "segmented-control": "src/components/SegmentedControl.tsx",
  "sheet": "src/components/Sheet.tsx",
  "sidebar": "src/components/Sidebar.tsx",
  "slider": "src/components/Slider.tsx",
  "stepper": "src/components/Stepper.tsx",
  "table": "src/components/Table.tsx",
  "text-field": "src/components/TextField.tsx",
  "toast": "src/components/Toast.tsx",
  "toggle": "src/components/Toggle.tsx",
  "toolbar": "src/components/Toolbar.tsx",
  "window": "src/components/Window.tsx",
  overlay: "src/overlay/show.tsx",
};

/**
 * 备注: Vite 库模式忽略 build.minify（实测 1.1MB 未压缩），
 * 故在 generateBundle 阶段用 esbuild 真压缩 JS 与 CSS。
 */
function minifyLib(): Plugin {
  return {
    name: "ad-minify-lib",
    enforce: "post",
    async generateBundle(_options, bundle) {
      for (const item of Object.values(bundle)) {
        if (item.type === "chunk") {
          const out = await transform(item.code, { loader: "js", minify: true, target: "es2022" });
          item.code = out.code;
        }
        if (item.type === "asset" && item.fileName.endsWith(".css")) {
          const css = typeof item.source === "string" ? item.source : new TextDecoder().decode(item.source);
          const out = await transform(css, { loader: "css", minify: true });
          item.source = out.code;
        }
      }
    },
  };
}

/** Library build: 主入口 + 每组件入口，esbuild 压缩，共享 chunk 去重。 */
export default defineConfig({
  plugins: [react(), minifyLib()],
  build: {
    outDir: "dist-lib",
    // 备注: 单份 style.css（主入口与组件入口共用），保 ./style.css 导出不变
    cssCodeSplit: false,
    lib: {
      entry: { "apple-design-macos": "src/index.ts", ...componentEntries },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
      cssFileName: "style",
    },
    rollupOptions: {
      // 备注: react-dom/client 必须外置，否则 overlay 入口会把整个 ReactDOM 打进包（原 1.1MB 主因）
      external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"],
      treeshake: true,
    },
  },
});
