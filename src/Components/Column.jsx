import { useContext, useState } from "react";
import { AppContext } from "../AppContext";
import { IoCloseSharp } from "react-icons/io5";
import { produce } from "immer";
import AlertDialogDemo from "./Alert";
import { useDroppable } from "@dnd-kit/core";
import { motion, AnimatePresence } from "framer-motion";
import Card from "./Card";
import { toast } from "react-toastify";

const Column = ({ title, tasks, columnId }) => {
  const { selectedBoardIndex, setData } = useContext(AppContext);
  const [isOpen, setOpen] = useState(false);

  const { setNodeRef } = useDroppable({
    id: columnId,
    data: {
      type: "column",
      columnId,
    },
  });

  const handleAddTask = () => {
    setData((prev) =>
      produce(prev, (draft) => {
        const column = draft[selectedBoardIndex].columns.find(
          (col) => col.id === columnId,
        );
        column.tasks.push({
          id: Date.now(),
          title: "New Task",
        });
      }),
    );
  };

  const handleDeleteColumn = () => {
    setData((prev) =>
      produce(prev, (draft) => {
        draft[selectedBoardIndex].columns = draft[
          selectedBoardIndex
        ].columns?.filter((col) => col.id !== columnId);
      }),
    );
    toast.success("Column Deleted Successfully");
  };

  return (
    <div className="bg-lines-light flex w-72 shrink-0 flex-col self-start rounded-lg px-2 shadow">
      <div className="flex items-center justify-between">
        <h2 className="group/column bg-lines-light text-heading-s relative top-0 rounded px-2 py-4">
          {title} ({tasks?.length})
        </h2>
        <button onClick={() => setOpen(true)}>
          <IoCloseSharp />
        </button>
      </div>

      <div className="mb-5 flex min-h-[50px] flex-col gap-5" ref={setNodeRef}>
        <AnimatePresence>
          {tasks?.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -15 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              <Card title={item?.title} cardId={item.id} columnId={columnId} />
            </motion.div>
          ))}
        </AnimatePresence>

        <AlertDialogDemo
          isOpen={isOpen}
          setOpen={setOpen}
          Message="Are you sure you want to delete this column? This action cannot be undone"
          onConfirm={handleDeleteColumn}
        />

        <button
          onClick={handleAddTask}
          className="border-light-grey bg-lines-light text-heading-m text-medium-grey -mx-2 mt-auto border-t px-2 py-4"
        >
          + Add New Task
        </button>
      </div>
    </div>
  );
};

export default Column;
