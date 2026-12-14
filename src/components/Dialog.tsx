import { useId, type ReactNode, type RefObject } from "react";

/** Modal shell: a title, a close button, and a backdrop that closes on click. */
export function Dialog({
  dialogRef,
  title,
  children,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  children: ReactNode;
}) {
  const titleId = useId();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="m-auto w-[min(92vw,30rem)] rounded-lg p-0 text-ink shadow-2xl"
      onClick={(e) => {
        // Clicking the backdrop closes the dialog.
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="px-6 pt-6 pb-7">
        <div className="flex items-start justify-between">
          <h2 id={titleId} className="text-2xl font-extrabold">
            {title}
          </h2>
          <form method="dialog">
            <button
              aria-label="Close"
              className="-mt-1 -mr-2 flex size-9 items-center justify-center rounded-full text-2xl leading-none hover:bg-[#eceeef]"
            >
              ×
            </button>
          </form>
        </div>
        {children}
      </div>
    </dialog>
  );
}
