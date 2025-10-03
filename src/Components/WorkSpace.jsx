import { useContext, useMemo } from "react";
import Column from "./Column";
import { AppContext } from "../AppContext";
import { produce } from "immer";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { AnimatePresence, motion } from "framer-motion";

const WorkSpace = () => {
  const { data, selectedBoardIndex, setData } = useContext(AppContext);
  const columns = data?.[selectedBoardIndex]?.columns;

  const handleAddColumns = () => {
    setData((prev) =>
      produce(prev, (draft) => {
        draft[selectedBoardIndex].columns.push({
          id: Date.now(),
          title: `New Column ${draft[selectedBoardIndex].columns.length}`,
          tasks: [],
        });
      }),
    );
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 10 },
    }),
  );

  const onHandleDragEnd = (event) => {
    const { over, active } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;
    const activeColumnId = active.data.current?.columnId;
    const overColumnId = over.data.current?.columnId;

    if (overId === activeId) return;

    if (activeColumnId === overColumnId) {
      const newColumn = columns.map((col) => {
        if (col.id === activeColumnId) {
          const activeIdIndex = col.tasks.findIndex(
            (task) => task.id === activeId,
          );
          const overIdIndex = col.tasks.findIndex((task) => task.id === overId);
          const tasks = arrayMove(col.tasks, activeIdIndex, overIdIndex);
          return { ...col, tasks };
        }
        return col;
      });
      setData((prev) =>
        produce(prev, (draft) => {
          draft[selectedBoardIndex].columns = newColumn;
        }),
      );
    }
  };

  const tasksIds = useMemo(() => {
    let tasksIds = [];
    if (!columns || columns.length === 0) return tasksIds;

    for (let column of columns) {
      tasksIds = [...tasksIds, ...column.tasks.map((task) => task?.id)];
    }
    return tasksIds;
  }, [columns]);

  const onHandleDragOver = (event) => {
    const { over, active } = event;
    if (!over) return;

    const activeId = active.id;
    const activeColumnId = active.data.current?.columnId;
    const overColumnId = over.data.current?.columnId;

    if (overColumnId && activeColumnId !== overColumnId) {
      setData((prev) =>
        produce(prev, (draft) => {
          const activeColumn = draft[selectedBoardIndex].columns.find(
            (col) => col.id === activeColumnId,
          );
          const overColumn = draft[selectedBoardIndex].columns.find(
            (col) => col.id === overColumnId,
          );
          if (!activeColumn || !overColumn) return;

          const taskIndex = activeColumn.tasks.findIndex(
            (task) => task.id === activeId,
          );
          if (taskIndex === -1) return;

          const [movedTask] = activeColumn.tasks.splice(taskIndex, 1);
          overColumn.tasks.push(movedTask);
        }),
      );
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={onHandleDragEnd}
      onDragOver={onHandleDragOver}
    >
      <SortableContext items={tasksIds} strategy={verticalListSortingStrategy}>
        <div className="bg-light-grey flex h-[calc(100vh-97px)] flex-1 gap-6 overflow-auto p-6">
          <AnimatePresence mode="popLayout">
            {columns?.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <SortableContext
                  key={item.id}
                  items={item.tasks.map((task) => task.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <Column
                    columnId={item.id}
                    title={item.title}
                    tasks={item.tasks}
                  />
                </SortableContext>
              </motion.div>
            ))}
          </AnimatePresence>

          {data?.length ? (
            <button
              onClick={handleAddColumns}
              className="bg-lines-light text-medium-grey text-heading-l flex h-[50px] w-72 shrink-0 flex-col self-start rounded-lg px-2 py-2.5 font-medium shadow"
            >
              + New Column
            </button>
          ) : null}
        </div>
      </SortableContext>
    </DndContext>
  );
};

export default WorkSpace;
