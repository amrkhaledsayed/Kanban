import { useContext, useState } from "react";
import { AppContext } from "../AppContext";
import { produce } from "immer";
import AlertDialogDemo from "./Alert";
import React from "react";
import { useSortable, defaultAnimateLayoutChanges } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { toast } from "react-toastify";

const Card = ({ title: initialTitle, cardId, columnId }) => {
  const {
    attributes,

    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: cardId,
    data: { columnId },
    animateLayoutChanges: (args) => defaultAnimateLayoutChanges(args),
  });

  const { setData, selectedBoardIndex } = useContext(AppContext);
  const [title, setTitle] = useState(initialTitle);
  const [isOpen, setOpen] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      setIsEditingTitle(false);
      updateTaskHandle();
    }
  };

  const handleDeleteTask = () => {
    setData((prev) =>
      produce(prev, (draft) => {
        const column = draft[selectedBoardIndex].columns;
        const columnSelected = column.find((col) => col.id === columnId);
        if (!columnSelected) return;
        columnSelected.tasks = columnSelected.tasks.filter(
          (task) => task.id !== cardId,
        );
      }),
    );
    toast.success("Task Deleted Successfully");
  };

  const updateTaskHandle = () => {
    setData((prev) =>
      produce(prev, (draft) => {
        const column = draft[selectedBoardIndex].columns.find(
          (col) => col.id === columnId,
        );
        const task = column.tasks.find((task) => task.id === cardId);
        if (!title?.trim() || title === undefined) {
          setTitle("New Task");
          task.title = "New Task";
        } else {
          task.title = title;
        }
      }),
    );
    setIsEditingTitle(false);
  };

  const style = {
    transform: CSS.Transform.toString(
      transform && { ...transform, scale: isDragging ? 1.05 : 1 },
    ),
    transition: transition || "transform 300ms cubic-bezier(0.25, 1, 0.5, 1)",
    opacity: isDragging ? 0.75 : 1,
    boxShadow: isDragging
      ? "0 12px 20px rgba(0,0,0,0.15)"
      : "0 4px 6px rgba(0,0,0,0.05)",
    border: isDragging ? "1px dashed #bbb" : "1px solid transparent",
  };

  return (
    <div
      className="group relative flex min-h-16 justify-between gap-2 rounded-md bg-white px-4 py-3 shadow-sm transition-all duration-300 ease-in-out hover:shadow-lg"
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
    >
      {isEditingTitle ? (
        <textarea
          type="text"
          value={title}
          autoFocus
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => updateTaskHandle()}
          onKeyDown={(e) => handleKeyDown(e, setIsEditingTitle)}
          className="w-full resize-none border-b border-gray-300 bg-transparent focus:outline-none"
        />
      ) : (
        <p
          className="text-medium-grey cursor-pointer font-medium"
          onDoubleClick={() => setIsEditingTitle(true)}
        >
          {title}
        </p>
      )}

      <AlertDialogDemo
        isOpen={isOpen}
        setOpen={setOpen}
        Message="Are you sure you want to delete this task? This action cannot be undone"
        onConfirm={handleDeleteTask}
      />

      <button
        className="text-medium-grey font-bold transition-colors duration-200 ease-in-out group-hover:text-red-500"
        onClick={() => setOpen(true)}
      >
        Delete
      </button>
    </div>
  );
};

export default Card;
