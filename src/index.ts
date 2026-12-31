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
export { SegmentedControl } from "./components/SegmentedControl";
export type { SegmentedControlProps, Segment } from "./components/SegmentedControl";
export { Slider } from "./components/Slider";
export type { SliderProps } from "./components/Slider";
export { Stepper } from "./components/Stepper";
export type { StepperProps } from "./components/Stepper";
export { ProgressIndicator } from "./components/ProgressIndicator";
export type { ProgressIndicatorProps } from "./components/ProgressIndicator";

export { Layout } from "./components/Layout";
export type { LayoutProps } from "./components/Layout";
export { List, ListSection, ListRow } from "./components/List";
export type { ListProps, ListSectionProps, ListRowProps } from "./components/List";
export { TextField } from "./components/TextField";
export type { TextFieldProps, TextFieldInput } from "./components/TextField";
export { SearchField } from "./components/SearchField";
export type { SearchFieldProps } from "./components/SearchField";
export { Picker } from "./components/Picker";
export type { PickerProps, PickerOption } from "./components/Picker";
export { PopUpButton } from "./components/PopUpButton";
export type { PopUpButtonProps } from "./components/PopUpButton";
export { ColorPicker } from "./components/ColorPicker";
export type { ColorPickerProps } from "./components/ColorPicker";
export { DateTimePicker } from "./components/DateTimePicker";
export type { DateTimePickerProps } from "./components/DateTimePicker";

export { Alert } from "./components/Alert";
export type { AlertProps, AlertAction, AlertInput } from "./components/Alert";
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
export { Sidebar, SidebarSection, SidebarItem } from "./components/Sidebar";
export type { SidebarProps, SidebarSectionProps, SidebarItemProps, SidebarTrailing } from "./components/Sidebar";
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
  showAlert,
  showSheet,
  notify,
  showMenu,
  showPopover,
  toast,
} from "./overlay/show";
export type {
  CloseablePromise,
  ShowAlertOptions,
  ShowSheetOptions,
  NotifyOptions,
  ShowMenuOptions,
  ShowPopoverOptions,
  ToastOptions,
  OverlayResult,
  OverlayCloseReason,
} from "./overlay/show";
export type { OverlayHandle } from "./overlay/mount";
