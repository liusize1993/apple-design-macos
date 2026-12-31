# List 列表

```tsx
import { List, ListSection, ListRow, Toggle } from "@liusize1993/apple-design-macos";
export default () => (
  <List>
    <ListSection header="通用">
      <ListRow title="飞行模式" accessory="chevron" />
      <ListRow title="无线局域网" value="已连接" accessory="chevron" />
      <ListRow title="通知" />
    </ListSection>
  </List>
);
```
