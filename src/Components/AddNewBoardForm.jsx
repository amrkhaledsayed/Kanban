import { useContext, useState } from "react";
import Button from "./Button";
import TextField from "./TextField";
import { IoClose } from "react-icons/io5";
import { AppContext } from "../AppContext";
import { toast, ToastContainer } from "react-toastify";
import { produce } from "immer";

const AddNewBoardForm = ({
  toggleDialog,
  setSelectedBoardIndex,
  mood = "add",
}) => {
  const [columnsArray, setColumnsArray] = useState([{ id: Date.now() }]);

  const { setData, data, selectedBoardIndex } = useContext(AppContext);

  const addColumnHandel = () => {
    if (mood === "edit") {
      setData((prev) =>
        produce(prev, (draft) => {
          draft[selectedBoardIndex].columns.push({
            id: Date.now(),
            title: "",
            tasks: [],
          });
        }),
      );
    } else {
      setColumnsArray((prev) => [...prev, { id: Date.now() }]);
    }
  };

  const removeColumnHandel = (id) => {
    if (mood === "edit") {
      setData((prev) =>
        produce(prev, (draft) => {
          draft[selectedBoardIndex].columns = (
            draft[selectedBoardIndex].columns || []
          ).filter((col) => col.id !== id);
        }),
      );
    } else {
      setColumnsArray((prev) => prev.filter((col) => col.id !== id));
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const nameBoard = formData.get("boardName");
    if (mood === "edit") {
      setData((prev) =>
        prev.map((board, index) =>
          index === selectedBoardIndex
            ? {
                ...board,
                title: nameBoard,
                columns: board.columns.map((col) => ({
                  ...col,
                  title: formData.get(col.id),
                })),
              }
            : board,
        ),
      );
      toast.success("Board updated successfully");
    } else {
      setData((prev) => {
        const newData = [
          ...prev,
          {
            id: Date.now(),
            title: nameBoard,
            columns: columnsArray.map((col) => ({
              id: col.id,
              title: formData.get(col.id),
              tasks: [],
            })),
          },
        ];
        setSelectedBoardIndex(newData.length - 1);
        return newData;
      });
      toast.success("Board created successfully");
    }
    toggleDialog(false);
  };

  return (
    <form onSubmit={handleFormSubmit}>
      <div className="mt-2.5 flex flex-col items-start gap-4">
        <div className="flex w-full flex-col gap-1.5">
          <p className="text-medium-grey font-medium">Name</p>
          <TextField
            placeholder="e.g Web Design"
            required
            name="boardName"
            defaultValue={
              mood === "edit" ? data?.[selectedBoardIndex]?.title : undefined
            }
          />
        </div>

        <div className="flex w-full flex-col gap-1.5">
          <p className="text-medium-grey mb-1.5 font-medium">Columns</p>

          {(mood === "edit"
            ? data?.[selectedBoardIndex]?.columns
            : columnsArray
          )?.map((col) => (
            <div key={col.id} className="flex items-center gap-1.5">
              <TextField
                placeholder="e.g Web Design"
                required
                name={col.id}
                defaultValue={mood === "edit" ? col.title : undefined}
              />
              <button type="button" onClick={() => removeColumnHandel(col.id)}>
                <IoClose className="text-medium-grey h-[2rem] w-[2rem] cursor-pointer" />
              </button>
            </div>
          ))}

          <Button
            variant="secondary"
            isFullWidth
            type="button"
            onClick={addColumnHandel}
          >
            + Add New Column
          </Button>
        </div>

        {mood === "edit" ? (
          <Button isFullWidth>Edit Board</Button>
        ) : (
          <Button isFullWidth>Create New Board</Button>
        )}
      </div>
    </form>
  );
};

export default AddNewBoardForm;
