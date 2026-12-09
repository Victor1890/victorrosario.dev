import { ComponentPropsWithoutRef, useEffect, useRef } from "react";

/*
 * Native modal dialog: the browser handles Escape, focus and the inert page.
 * Do not set a display class on it, or it stays visible when closed.
 */
export default function Modal({
  open,
  onClose,
  children,
  ...props
}: ComponentPropsWithoutRef<"dialog"> & {
  open: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    // Escape is the keyboard way out; the click only covers the backdrop.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      {...props}
    >
      {open && children}
    </dialog>
  );
}
