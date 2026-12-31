# Button 按钮

```tsx
import { Button } from "@liusize1993/apple-design-macos";
export default () => (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button>主要按钮</Button>
    <Button type="gray">灰色</Button>
    <Button type="plain">文字按钮</Button>
    <Button role="destructive">删除</Button>
  </div>
);
```
