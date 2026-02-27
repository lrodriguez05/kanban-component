import { useDroppable } from "@dnd-kit/react";
import DraggableTask from "./draggable-task";

function TaskComponent({ tasks = [], renderTask, column }) {
  const { ref: dropRef } = useDroppable({
    id: column.key,
  });

  return (
    <ol ref={dropRef} className="flex flex-col gap-2 p-1 overflow-y-auto">
      {tasks
        .filter((task) => task.status === column.key)
        .map((task) => (
          <DraggableTask key={task.id} task={task} renderTask={renderTask} />
        ))}
    </ol>
  );
}

export default TaskComponent;
