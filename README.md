# Apple Design macOS

macOS 27 桌面端组件库（React 19），2026-12-31 自
`@liusize1993/apple-design` 27.0.19 拆分。PC 端只用这个库，
手机端用 `@liusize1993/apple-design-ios`，两个库独立版本、独立发布。

## 安装与使用

```bash
npm install @liusize1993/apple-design-macos
```

```tsx
import { Button, Sidebar, Table, Window } from "@liusize1993/apple-design-macos";
import "@liusize1993/apple-design-macos/style.css";
```

## 组件（29 个）

桌面端专有：Window、Table、ComboBox、PopUpButton。
通用（与 iOS 库同 API 口径）：Alert、Badge、Button、Checkbox、
ColorPicker、DateTimePicker、EmptyState、Layout、List、Menu、
Notification、Picker、Popover、ProgressIndicator、Radio、SearchField、
SegmentedControl、Sheet、Sidebar、Slider、Stepper、TextField、Toast、
Toggle、Toolbar。另含数据层 `useResource` / `mutateResource`。

弹窗默认函数式调用，无 Provider：`showAlert` / `showSheet` /
`showMenu` / `showPopover` / `notify` / `toast`，选择型 resolve
`{ action, reason }`。视觉变体统一 `variant`，`onChange(value)`。

桌面密度为默认量值，不需要再包 `data-ad-form-factor="macos"`：
正文 13px、按钮高 28、字段高 24、侧边栏行高按 macOS 量值。
颜色与材质 token 与 iOS 库同源。布局工具类：`.ad-mac-split`
（侧边栏加内容区）、`.ad-mac-columns`（多列）。原库未删。

## 开发

```bash
npm install
npm run typecheck
npm run build:lib
```

## 测试

```bash
npm test            # 标准 test 文件（Vitest + jsdom）：每组件 src/components/__tests__/*.test.tsx + 双库契约 contract/contract.test.ts
npm run test:overlay  # 真浏览器运行时验收（浮层/手势，jsdom 测不了的部分）
npm run tokens:check
npm run check:bundle
```

test 文件只测逻辑与 API 一致性（渲染、variant/状态、回调、受控/非受控、弹窗 {action, reason}）；
像素量值与手势不在 jsdom 覆盖内，仍靠截图与真浏览器验收。
