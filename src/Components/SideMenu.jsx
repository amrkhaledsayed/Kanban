import clsx from "clsx";
import { useContext } from "react";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import DialogDemo from "./Dialog";

import AddNewBoardForm from "./AddNewBoardForm";
import { AppContext } from "../AppContext";
import { IoCloseSharp } from "react-icons/io5";
const SideMenu = ({ isMobile, setOpenMenu, setDialogOpen }) => {
  const { data, selectedBoardIndex, setSelectedBoardIndex } =
    useContext(AppContext);

  const handleClick = (id) => {
    setSelectedBoardIndex(id);
    if (isMobile) setOpenMenu(false);
  };

  const handleClickAddButton = () => {
    setDialogOpen(true);
    if (isMobile) setOpenMenu(false);
  };

  return (
    <aside
      className={clsx(
        "side-menu border-lines-light -mt-px w-[300px] border-r bg-white",
        { "fixed z-10 h-screen w-full pt-7": isMobile },
      )}
    >
      {isMobile && (
        <button
          onClick={() => setOpenMenu(false)}
          className="ml-8 w-fit rounded hover:bg-gray-100"
        >
          <IoCloseSharp size="2rem" />
        </button>
      )}

      <div
        className={clsx(
          "border-lines-light flex w-[300px] items-center gap-4 self-stretch border-r pt-6 pl-8 text-[32px] font-bold",
          { "w-full": isMobile },
        )}
      >
        Kanban
      </div>
      <p className="text-heading-s px-8 py-4">ALL BOARDS({data?.length})</p>
      <ul>
        {Array.isArray(data) &&
          data.map((item, index) => (
            <li key={item.id}>
              <button
                className={clsx(
                  "text-heading-m text-medium-grey flex w-11/12 items-center gap-4 rounded-e-[10rem] px-8 py-4 transition",
                  {
                    "bg-main-purple hover:bg-main-purple !text-white":
                      selectedBoardIndex === index,
                  },
                  {
                    "hover:bg-main-purple/10 hover:text-main-purple":
                      selectedBoardIndex !== index,
                  },
                )}
                onClick={() => handleClick(index)}
              >
                <MdOutlineSpaceDashboard className="h-[1.3rem] w-[1.3rem]" />
                {item.title}
              </button>
            </li>
          ))}

        <li>
          <button
            className="text-heading-m text-main-purple hover:bg-main-purple/10 hover:text-main-purple flex w-11/12 items-center gap-4 rounded-e-[10rem] px-8 py-4 transition"
            onClick={handleClickAddButton}
          >
            <MdOutlineSpaceDashboard className="h-[1.3rem] w-[1.3rem]" />+
            Create New Board
          </button>
        </li>
      </ul>
    </aside>
  );
};
export default SideMenu;
