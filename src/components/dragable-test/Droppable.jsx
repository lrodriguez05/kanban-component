import { useDroppable } from "@dnd-kit/react";

function Droppable({ id, children }) {
  const { ref } = useDroppable({
    id,
  });

  return (
    <div
      ref={ref}
      className="w-64 h-64 bg-gray-300 flex items-center justify-center"
    >
      {children}
    </div>
  );
}

export default Droppable;
