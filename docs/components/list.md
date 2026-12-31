# List 列表

```tsx
import { List, ListSection, ListRow, Toggle } from "@liusize1993/apple-design-macos";
export default () => (
  <List>
    <ListSection header="Section Heading">
      <ListRow title="Title" subtitle="Subtitle" accessory="chevron" />
      <ListRow title="Label" value="Value" accessory="chevron" />
      <ListRow title="Toggle" />
    </ListSection>
  </List>
);
```
