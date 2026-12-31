# Button 按钮

```tsx
import { Button } from "@liusize1993/apple-design-macos";
export default () => (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button>Label</Button>
    <Button type="gray">Label</Button>
    <Button type="plain">Borderless</Button>
    <Button role="destructive">Label</Button>
  </div>
);
```
