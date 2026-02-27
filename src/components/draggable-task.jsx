import { useDraggable } from "@dnd-kit/react";

function DraggableTask({ task, renderTask }) {
  const { ref, listeners, attributes } = useDraggable({
    id: task.id.toString(),
  });

  return renderTask ? (
    renderTask(task)
  ) : (
    <li
      ref={ref}
      {...listeners}
      {...attributes}
      className="group hover:ring-2 hover:ring-gray-400 flex items-center p-2 bg-white rounded-lg shadow hover:bg-gray-100 cursor-grab"
    >
      <input
        className="transition-all duration-300 opacity-0 w-0 h-0 group-hover:opacity-100 group-hover:mr-2 group-hover:w-5 group-hover:h-5"
        type="checkbox"
      />
      <div className="flex-1">
        <h3 className="text-lg font-semibold">{task.title}</h3>
        <p className="text-sm text-gray-600">{task.description}</p>
      </div>
    </li>
  );
}

export default DraggableTask;
