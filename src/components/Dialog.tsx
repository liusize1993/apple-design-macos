/** Dialog 警告弹窗：函数式 showDialog 优先，声明式保留；结果 {action, reason}。 */
/**
 * Dialog — 警告弹窗（UIAlertController .dialog），Liquid Glass，桌面量值见 CSS。
 * 居中卡片，标题/文案左对齐，胶囊
 * 按钮：两个并排，其余竖排（量值见 CSS 桌面档）。
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./Dialog.css";

/** Dialog 进出动画时长（ms）：照 Konsta UI（MIT）Dialog 的 duration-400。 */
export const DIALOG_ANIMATION_MS = 400;

/** 是否要求减少动态效果（此时进出动画直接跳过）。 */
function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Dialog 动作语义角色。 */
export type DialogActionRole = "default" | "cancel" | "destructive";

/** Dialog 的一个按钮。 */
export interface DialogAction {
  /** 按钮文字。 */
  label: string;
  /** destructive 红字，cancel 为普通次要动作，默认 default。 */
  role?: DialogActionRole;
  /** 首选动作：半粗，如 UIKit 的 preferredAction。 */
  preferred?: boolean;
  /** 点击回调，在弹窗关闭前触发。 */
  onClick?: () => void;
}

/** Dialog 内输入框（kit Input Field x 1 / x 2）。 */
export interface DialogInput {
  /** 占位文字。 */
  placeholder?: string;
  /** 受控值。 */
  value?: string;
  /** 非受控初始值。 */
  defaultValue?: string;
  /** 输入类型，如 text / password。 */
  type?: string;
  /** 值变化回调，参数为新文本。 */
  onChange?: (value: string) => void;
}

/** Dialog 属性。 */
export interface DialogProps {
  /** 是否呈现。 */
  open: boolean;
  /** 标题，左对齐。 */
  title: ReactNode;
  /** 可选正文，左对齐。 */
  message?: ReactNode;
  /** 按钮数组；恰好两个时并排，否则竖排。 */
  actions: DialogAction[];
  /** 输入框数组（kit Input Field x 1 / x 2），渲染在文案与按钮之间。 */
  inputs?: DialogInput[];
  /** Dialog 应关闭时回调（点按钮、Esc、点遮罩）。 */
  onClose: () => void;
  /** 点遮罩是否关闭，默认 false；Esc 始终关闭。 */
  maskClosable?: boolean;
  /** 卡片附加 className。 */
  className?: string;
  /** Portal 目标，默认 document.body（函数式浮层传入槽位）。 */
  container?: HTMLElement | null;
}

/** 模态警告弹窗，经 portal 渲染到 document.body。 */
export function Dialog({
  open,
  title,
  message,
  actions,
  inputs,
  onClose,
  maskClosable = false,
  className,
  container,
}: DialogProps) {
  // 动画阶段：照 Konsta UI（MIT）Dialog——关闭态 scale(0.85)+opacity 0，
  // 遮罩 opacity 0，进出同为 400ms transition。rendered 控制挂载，
  // entered 控制关闭态 class；open 变 false 后先播退出再卸载。
  const [rendered, setRendered] = useState(open);
  const cardRef = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (open) {
      setRendered(true);
      // 先强制回流让关闭态样式真正生效，再 rAF 翻到打开态，
      // 否则翻转发生在首帧绘制前，transition 不会跑。
      void cardRef.current?.offsetHeight;
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        void cardRef.current?.offsetHeight;
        inner = requestAnimationFrame(() => setEntered(true));
      });
      return () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(inner);
      };
    }
    if (!rendered) return;
    setEntered(false);
    const timer = setTimeout(
      () => setRendered(false),
      prefersReducedMotion() ? 0 : DIALOG_ANIMATION_MS,
    );
    return () => clearTimeout(timer);
    // rendered 只作进入退出阶段的门闩，不参与依赖重跑。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!rendered) return null;

  const sideBySide = actions.length === 2;

  return createPortal(
    <div
      className={`ad-dialog-scrim${entered ? "" : " ad-dialog-scrim-closed"}`}
      onClick={open && maskClosable ? onClose : undefined}
    >
      <div
        ref={cardRef}
        className={`ad-dialog ad-glass${entered ? "" : " ad-dialog-closed"}${className ? ` ${className}` : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ad-dialog-text">
          <div className="ad-dialog-title">{title}</div>
          {message != null && <div className="ad-dialog-message">{message}</div>}
        </div>
        {inputs != null && inputs.length > 0 && (
          <div className="ad-dialog-inputs">
            {inputs.map((input, i) => (
              <AlertInputField key={i} input={input} />
            ))}
          </div>
        )}
        <div
          className={`ad-dialog-actions${sideBySide ? " ad-dialog-actions-row" : ""}`}
        >
          {actions.map((action, i) => (
            <button
              key={i}
              type="button"
              className={[
                "ad-dialog-button",
                action.role === "destructive" ? "ad-dialog-button-destructive" : "",
                // kit：只有首选动作是 Primary（tint 玻璃、
                // 半粗）；Cancel 与普通动作同为 Secondary。
                action.preferred && action.role !== "destructive"
                  ? "ad-dialog-button-emphasis"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => {
                action.onClick?.();
                onClose();
              }}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>,
    container ?? document.body,
  );
}

/** 单个 Dialog 输入框，本地状态（局部更新）。 */
function AlertInputField({ input }: { input: DialogInput }) {
  const [inner, setInner] = useState(input.defaultValue ?? "");
  const text = input.value ?? inner;
  return (
    <input
      className="ad-dialog-input"
      type={input.type ?? "text"}
      value={text}
      placeholder={input.placeholder}
      onChange={(event) => {
        if (input.value === undefined) setInner(event.target.value);
        input.onChange?.(event.target.value);
      }}
    />
  );
}
