import { useState } from "react";
import TaskComponent from "./task-component";
import { Plus } from "lucide-react";
import { DragDropProvider } from "@dnd-kit/react";

function KanbanComponent({
  columnsToMap = [],
  tasksToMap = [],
  renderTask,
  renderHeader,
}) {
  const [columns, setColumns] = useState(columnsToMap);
  const [tasks, setTasks] = useState(tasksToMap);

  const handleAddTask = (columnId) => {
    const newTask = {
      id: tasks.length + 1,
      title: `Task ${tasks.length + 1}`,
      description: `Description for Task ${tasks.length + 1}`,
      status: columns.find((column) => column.id === columnId).key,
    };
    setTasks([...tasks, newTask]);
  };
  const handleAddColumn = () => {
    const newColumn = {
      id: columns.length + 1,
      title: `Column ${columns.length + 1}`,
      key: `NEW_COLUMN_${columns.length + 1}`,
    };
    setColumns([...columns, newColumn]);
  };

  const [isDroped, setIsDropped] = useState(false);

  return (
    <DragDropProvider
      onDragEnd={(event) => {
        if (event.canceled) return;

        const { target } = event.operation;
        setIsDropped(target?.id === "droppable");
      }}
    >
      <ol className="flex gap-10 p-3 items-start h-full overflow-x-auto">
        {columns.map((column) => (
          <li
            key={column.id}
            className="flex flex-col bg-gray-200 min-w-75 max-h-[90vh] p-3 rounded-lg "
          >
            {renderHeader ? (
              renderHeader(column)
            ) : (
              <h2 className="text-black text-lg font-semibold px-3 mb-1">
                {column.title}
              </h2>
            )}

            <TaskComponent
              tasks={tasks}
              renderTask={renderTask}
              column={column}
            />

            <div className="flex gap-4 justify-between items-center mt-3 pr-2">
              <button
                className="flex flex-1 justify-start hover:bg-gray-400 hover:text-gray-50 text-black px-3 py-1 rounded-lg transition-colors duration-300"
                onClick={() => {
                  handleAddTask(column.id);
                }}
              >
                Add Task
              </button>
              <button>X</button>
            </div>
          </li>
        ))}
        <li className="flex flex-col bg-gray-200 min-w-75 max-h-[90vh] p-3 rounded-lg ">
          <button
            className="text-md font-semibold text-start flex gap-2"
            onClick={() => {
              handleAddColumn();
            }}
          >
            <Plus /> Add New Column
          </button>
        </li>
      </ol>
    </DragDropProvider>
  );
}

export default KanbanComponent;
