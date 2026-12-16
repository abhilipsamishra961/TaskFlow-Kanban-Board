
import { MoreHorizontal } from "lucide-react";
import TaskCard from "./TaskCard";

function TaskColumn({
  column,
  getAssigneeName,
  activeTaskId,
  setActiveTaskId,
  selectedTaskId,
  setSelectedTaskId,
  canManage,
  statusOptions,
  onStatusChange,
  handleDragStart,
  handleDrop,
  handleOpenEditTask,
  handleDeleteTask,
}) {
  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => handleDrop(e, column.title)}
      className="bg-slate-50 border-2 border-slate-300 rounded-2xl p-4 min-h-80 min-w-0 shadow-sm hover:border-purple-300 transition-all duration-300"
    >
      {/* COLUMN HEADER */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={`w-2.5 h-2.5 rounded-full shrink-0 ${column.color}`}
          />

          <h3 className="text-slate-800 font-semibold text-sm tracking-wide">
            {column.title}
          </h3>

          <span className="text-xs bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-slate-600">
            {column.tasks.length}
          </span>
        </div>

        <MoreHorizontal
          size={20}
          className="text-slate-400 hover:text-slate-700 cursor-pointer"
        />
      </div>

      {/* TASK CARDS */}
      <div className="space-y-3">
        {column.tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            columnTitle={column.title}
            assigneeName={getAssigneeName(task.assignee)}
            isSelected={selectedTaskId === task.id}
            onSelect={() => setSelectedTaskId(task.id)}
            activeTaskId={activeTaskId}
            setActiveTaskId={setActiveTaskId}
            canManage={canManage}
            statusOptions={statusOptions}
            onStatusChange={onStatusChange}
            handleDragStart={handleDragStart}
            handleOpenEditTask={handleOpenEditTask}
            handleDeleteTask={handleDeleteTask}
          />
        ))}

        {column.tasks.length === 0 && (
          <p className="text-xs text-slate-400 text-center py-8">
            No matching tasks
          </p>
        )}
      </div>
    </div>
  );
}

export default TaskColumn;
