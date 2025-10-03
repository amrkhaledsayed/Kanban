import { CiEdit, CiMenuKebab } from "react-icons/ci";
import DropdownMenuDemo from "./DropdownPrimitive";
import { useContext, useState } from "react";
import DialogDemo from "./Dialog";
import AlertDialogDemo from "./Alert";
import { AppContext } from "../AppContext";
import AddNewBoardForm from "./AddNewBoardForm";
import { toast } from "react-toastify";
import { HiMenu } from "react-icons/hi";
import { MdModeEditOutline, MdOutlineDelete } from "react-icons/md";

const Header = ({ isMobile, handleOpenMenu }) => {
  const [open, setOpen] = useState(false);
  const [openConfirm, setOpenConfirm] = useState(false);
  const { setData, selectedBoardIndex, setSelectedBoardIndex } =
    useContext(AppContext);

  const handleConfirm = () => {
    setData((prev) => {
      const newData = prev.toSpliced(selectedBoardIndex, 1);
      setSelectedBoardIndex(0);
      return newData;
    });
    setOpenConfirm(false);
    toast.success("Board Deleted Successfully");
  };

  return (
    <header className="flex h-[97px] shrink-0 items-center bg-white">
      {isMobile && (
        <div className="p-2">
          <button onClick={handleOpenMenu}>
            <HiMenu size="2rem" />
          </button>
        </div>
      )}
      <div className="border-lines-light flex w-full flex-1 items-center justify-between self-stretch border-b px-[2rem]">
        <h2 className="text-heading-xl font-bold">Platform</h2>
        <DropdownMenuDemo
          items={{
            edit: {
              label: (
                <span className="flex items-center gap-1">
                  <CiEdit size="1rem" />
                  Edit board
                </span>
              ),
              text: "Edit board",
              onClick: () => setOpen(true),
            },
            delete: {
              label: (
                <span className="flex items-center gap-1">
                  <MdOutlineDelete size="1rem" /> Delete Board
                </span>
              ),
              text: "Delete",
              onClick: () => setOpenConfirm(true),
            },
          }}
          triggerComponent={() => (
            <button>
              <CiMenuKebab className="h-[1.5rem] w-[2rem]" />
            </button>
          )}
        />
      </div>
      <DialogDemo isOpen={open} setOpen={setOpen}>
        Edit Board
        <AddNewBoardForm mood="edit" toggleDialog={setOpen} />
      </DialogDemo>
      <AlertDialogDemo
        isOpen={openConfirm}
        setOpen={setOpenConfirm}
        onConfirm={handleConfirm}
        Message="This action cannot be undone. This will permanently delete your board and remove all its data from our servers."
      />
    </header>
  );
};
export default Header;
