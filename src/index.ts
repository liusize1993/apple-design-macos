/**
 * Apple Design macOS — macOS 27 桌面端组件库（React 19）。
 * 从 @liusize1993/apple-design 27.0.19 拆分，桌面密度为默认量值，
 * 不再需要 data-ad-form-factor 开关。
 * 样式只引一次：`import "@liusize1993/apple-design-macos/style.css"`。
 */
import "./base.css";
import "./tokens.mac.css";

export { Button } from "./components/Button";
export type { ButtonProps, ButtonVariant, ButtonSize } from "./components/Button";
export { Toggle } from "./components/Toggle";
export type { ToggleProps } from "./components/Toggle";
export { Segmented } from "./components/Segmented";
export type { SegmentedProps, Segment } from "./components/Segmented";
export { Range } from "./components/Range";
export type { RangeProps } from "./components/Range";
export { Stepper } from "./components/Stepper";
export type { StepperProps } from "./components/Stepper";
export { Progressbar } from "./components/Progressbar";
export type { ProgressbarProps } from "./components/Progressbar";

export { Layout } from "./components/Layout";
export type { LayoutProps } from "./components/Layout";
export { List, ListGroup, ListItem } from "./components/List";
export type { ListProps, ListGroupProps, ListItemProps } from "./components/List";
export { Input } from "./components/Input";
export type { InputProps, InputField } from "./components/Input";
export { Searchbar } from "./components/Searchbar";
export type { SearchbarProps } from "./components/Searchbar";
export { Picker } from "./components/Picker";
export type { PickerProps, PickerOption } from "./components/Picker";
export { PopUpButton } from "./components/PopUpButton";
export type { PopUpButtonProps } from "./components/PopUpButton";
export { ColorPicker } from "./components/ColorPicker";
export type { ColorPickerProps } from "./components/ColorPicker";
export { DateTimePicker } from "./components/DateTimePicker";
export type { DateTimePickerProps } from "./components/DateTimePicker";

export { Dialog } from "./components/Dialog";
export type { DialogProps, DialogAction, DialogInput } from "./components/Dialog";
export { Sheet } from "./components/Sheet";
export type { SheetProps } from "./components/Sheet";
export { Menu } from "./components/Menu";
export type { MenuProps, MenuItem, MenuQuickAction } from "./components/Menu";
export { Popover } from "./components/Popover";
export type { PopoverProps, PopoverVariant } from "./components/Popover";
export { Notification } from "./components/Notification";
export type { NotificationProps } from "./components/Notification";
export { EmptyState } from "./components/EmptyState";
export type { EmptyStateProps } from "./components/EmptyState";

export { Toolbar } from "./components/Toolbar";
export type { ToolbarProps, ToolbarItem, ToolbarSize } from "./components/Toolbar";
export { Panel, PanelSection, PanelItem } from "./components/Panel";
export type { PanelProps, PanelSectionProps, PanelItemProps, PanelTrailing } from "./components/Panel";
export { Badge } from "./components/Badge";
export type { BadgeProps, BadgeVariant } from "./components/Badge";
export { Toast } from "./components/Toast";
export type { ToastProps } from "./components/Toast";
export { Window } from "./components/Window";
export type { WindowProps } from "./components/Window";

export { Checkbox } from "./components/Checkbox";
export type { CheckboxProps } from "./components/Checkbox";
export { Radio } from "./components/Radio";
export type { RadioProps } from "./components/Radio";
export { ComboBox } from "./components/ComboBox";
export type { ComboBoxProps, ComboBoxOption } from "./components/ComboBox";

export { Table } from "./components/Table";
export type { TableProps, TableColumn } from "./components/Table";

export { useAsyncAction } from "./useAsyncAction";
export { t } from "./i18n";
export type { StringKey } from "./i18n";

export { useResource, mutateResource, setResourceData, invalidateResource } from "./data";
export type { ResourceState, UseResourceOptions } from "./data";

// 函数式浮层：默认弹窗用法——在点击处直接调用，无预挂载组件、无根
// Provider。选择型浮层 resolve { action, reason }。声明式组件仍可用。
export {
  showDialog,
  showSheet,
  notify,
  showMenu,
  showPopover,
  toast,
} from "./overlay/show";
export type {
  CloseablePromise,
  ShowDialogOptions,
  ShowSheetOptions,
  NotifyOptions,
  ShowMenuOptions,
  ShowPopoverOptions,
  ToastOptions,
  OverlayResult,
  OverlayCloseReason,
} from "./overlay/show";
export type { OverlayHandle } from "./overlay/mount";
