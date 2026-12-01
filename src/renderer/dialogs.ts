import { create } from "zustand";

// In-app replacements for window.alert/confirm. Native dialogs in Electron on
// Windows can open behind the app window (blocking the whole renderer) and
// leave the page without keyboard focus after they close.

type Toast = { id: number; message: string; error: boolean };
type ConfirmRequest = {
  title: string;
  message: string;
  confirmLabel: string;
  danger: boolean;
  resolve: (confirmed: boolean) => void;
};

export const useDialogs = create<{ toast?: Toast; confirm?: ConfirmRequest }>(
  () => ({}),
);
let nextToastId = 0;

export function notify(message: string, options: { error?: boolean } = {}) {
  useDialogs.setState({
    toast: { id: ++nextToastId, message, error: Boolean(options.error) },
  });
}

export function confirmAction(
  message: string,
  options: { title?: string; confirmLabel?: string; danger?: boolean } = {},
): Promise<boolean> {
  return new Promise((resolve) => {
    // Only one confirmation at a time; a newer request cancels the older one.
    useDialogs.getState().confirm?.resolve(false);
    useDialogs.setState({
      confirm: {
        title: options.title ?? "Please confirm",
        message,
        confirmLabel: options.confirmLabel ?? "Continue",
        danger: Boolean(options.danger),
        resolve,
      },
    });
  });
}
