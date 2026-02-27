import { Routes, Route } from "react-router";
import DragableProvider from "./components/dragable-test/dragable-provider";
import KanbanComponent from "./components/kanban-component";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Example />} />
    </Routes>
  );
}

function Example() {
  return (
    <KanbanComponent
      columnsToMap={columns}
      tasksToMap={tasks}
      //renderTask={renderTask}
      //renderHeader={renderHeader}
    />
  );
}

function renderTask(task) {
  return (
    <li
      key={task.id}
      className="bg-white p-3 rounded-lg shadow cursor-pointer hover:bg-gray-100 transition-colors"
    >
      <h3 className="text-lg font-semibold">{task.title}</h3>
      <p className="text-sm text-gray-600">{task.description}</p>
    </li>
  );
}

function renderHeader(column) {
  return <h2 className="text-black text-2xl font-bold mb-3">{column.title}</h2>;
}

const COLUMN_TYPES = {
  TO_DO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
  ARCHIVED: "Archived",
  NEW: "New",
};

const columns = [
  {
    id: 1,
    title: "To Do",
    key: COLUMN_TYPES.TO_DO,
  },
  {
    id: 2,
    title: "In Progress",
    key: COLUMN_TYPES.IN_PROGRESS,
  },
  {
    id: 3,
    title: "Done",
    key: COLUMN_TYPES.DONE,
  },
  {
    id: 4,
    title: "Archived",
    key: COLUMN_TYPES.ARCHIVED,
  },
  {
    id: 5,
    title: "New",
    key: COLUMN_TYPES.NEW,
  },
];

const tasks = [
  {
    id: 1,
    title: "Task 1",
    description: "Description for Task 1",
    status: COLUMN_TYPES.TO_DO,
  },
  {
    id: 2,
    title: "Task 2",
    description: "Description for Task 2",
    status: COLUMN_TYPES.IN_PROGRESS,
  },
  {
    id: 3,
    title: "Task 3",
    description: "Description for Task 3",
    status: COLUMN_TYPES.DONE,
  },
  {
    id: 4,
    title: "Task 4",
    description: "Description for Task 4",
    status: COLUMN_TYPES.ARCHIVED,
  },
  {
    id: 5,
    title: "Task 5",
    description: "Description for Task 5",
    status: COLUMN_TYPES.NEW,
  },
];
export default App;
