import { useCallback } from "react";
import { Modal, Notice } from "./components";
import { useDialogs } from "./dialogs";

// Renders the in-app confirm box and toast requested through ./dialogs.
export function DialogHost() {
  const { toast, confirm } = useDialogs();
  const dismissToast = useCallback(
    () => useDialogs.setState({ toast: undefined }),
    [],
  );
  const settle = (confirmed: boolean) => {
    const pending = useDialogs.getState().confirm;
    if (!pending) return;
    useDialogs.setState({ confirm: undefined });
    pending.resolve(confirmed);
  };
  return (
    <>
      {confirm && (
        <Modal title={confirm.title} onClose={() => settle(false)} top>
          <p className="text-sm text-[#4f5955] whitespace-pre-line">
            {confirm.message}
          </p>
          <div className="flex justify-end gap-2 mt-6">
            <button type="button" className="btn" onClick={() => settle(false)}>
              Cancel
            </button>
            <button
              type="button"
              data-autofocus
              className={
                confirm.danger
                  ? "btn !bg-[#a33b32] !text-white !border-[#a33b32]"
                  : "btn btn-primary"
              }
              onClick={() => settle(true)}
            >
              {confirm.confirmLabel}
            </button>
          </div>
        </Modal>
      )}
      {toast && (
        <Notice
          key={toast.id}
          message={toast.message}
          error={toast.error}
          onClose={dismissToast}
        />
      )}
    </>
  );
}
