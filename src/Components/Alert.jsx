import { AlertDialog } from "radix-ui";
import Button from "./Button";

const AlertDialogDemo = ({
  triggerComponent,
  Message,
  isOpen,
  setOpen,
  onConfirm,
}) => (
  <AlertDialog.Root open={isOpen} onOpenChange={setOpen}>
    <AlertDialog.Trigger asChild>{triggerComponent}</AlertDialog.Trigger>
    <AlertDialog.Portal>
      <AlertDialog.Overlay className="data-[state=open]:animate-overlayShow fixed inset-0 bg-black/50" />
      <AlertDialog.Content className="data-[state=open]:animate-contentShow fixed top-1/2 left-1/2 max-h-[85vh] w-[90vw] max-w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-md bg-white p-[25px] shadow-[var(--shadow-6)] focus:outline-none">
        <AlertDialog.Title className="text-mauve12 m-0 text-[17px] font-medium">
          Are you absolutely sure?
        </AlertDialog.Title>
        <AlertDialog.Description className="text-mauve11 mt-[15px] mb-5 text-[15px] leading-normal">
          {Message}
        </AlertDialog.Description>
        <div className="flex justify-end gap-[25px]">
          <AlertDialog.Cancel asChild>
            <button className="bg-mauve4 text-mauve11 hover:bg-mauve5 focus-visible:outline-mauve7 inline-flex h-[35px] items-center justify-center rounded px-[15px] leading-none font-medium outline-offset-1 outline-none select-none focus-visible:outline-2">
              Cancel
            </button>
          </AlertDialog.Cancel>
          <AlertDialog.Action asChild>
            <Button
              variant="destructive"
              onClick={onConfirm}
              className="bg-red4 text-red11 hover:bg-red5 focus-visible:outline-red7 inline-flex h-[35px] items-center justify-center rounded px-[15px] leading-none font-medium outline-offset-1 outline-none select-none focus-visible:outline-2"
            >
              Yes, delete board
            </Button>
          </AlertDialog.Action>
        </div>
      </AlertDialog.Content>
    </AlertDialog.Portal>
  </AlertDialog.Root>
);

export default AlertDialogDemo;
