
import {
  MoreHorizontal,
  CalendarDays,
  UserRound,
} from "lucide-react";

function TaskCard({
  task,
  columnTitle,
  assigneeName = "Unassigned",
  isSelected,
  onSelect,
  activeTaskId,
  setActiveTaskId,
  canManage = true,
  statusOptions = [],
  onStatusChange,
  handleDragStart,
  handleOpenEditTask,
  handleDeleteTask,
}) {
  return (
    <div
      draggable
      role="group"
      tabIndex={0}
      aria-label={`Select task: ${task.title}`}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (
          event.target === event.currentTarget &&
          (event.key === "Enter" || event.key === " ")
        ) {
          event.preventDefault();
          onSelect();
        }
      }}
      onDragStart={(e) =>
        handleDragStart(e, task, columnTitle)
      }
      style={{
        borderColor: isSelected ? "#356B9A" : "#4B83B5",
        borderStyle: "solid",
        borderWidth: isSelected ? "3px" : "2px",
        boxShadow: isSelected
          ? "0 0 0 3px rgba(75, 131, 181, 0.25)"
          : "0 1px 2px rgba(15, 23, 42, 0.08)",
      }}
      className="bg-white rounded-xl p-4 hover:bg-[#DCEBFA]/40 transition-all duration-300 cursor-pointer active:cursor-grabbing"
    >
      {/* TOP SECTION */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-medium bg-purple-50 text-purple-700 px-2.5 py-1 rounded-md">
          {task.tag}
        </span>

        {canManage && (
          <div className="relative" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() =>
                setActiveTaskId(
                  activeTaskId === task.id ? null : task.id
                )
              }
              className="text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg p-1 transition"
            >
              <MoreHorizontal size={19} />
            </button>

            {activeTaskId === task.id && (
              <div className="absolute right-0 top-8 z-30 w-32 bg-white border border-slate-200 rounded-lg shadow-xl p-1">
                <button
                  type="button"
                  onClick={() => handleOpenEditTask(task)}
                  className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-purple-50 hover:text-purple-700 rounded-md transition"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDeleteTask(task.id)}
                  className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* TASK DETAILS */}
      <h4 className="font-semibold text-sm text-slate-900 mb-2 leading-5">
        {task.title}
      </h4>

      <p className="text-xs text-slate-600 leading-5">
        {task.description}
      </p>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
        <UserRound size={14} />
        <span>
          Assigned to: <span className="font-medium text-[#356B9A]">{assigneeName}</span>
        </span>
      </p>

      {!canManage && onStatusChange && (
        <label className="mt-4 block text-xs font-medium text-slate-600">
          Update status
          <select
            value={columnTitle}
            onChange={(event) => onStatusChange(task, event.target.value)}
            onClick={(event) => event.stopPropagation()}
            className="mt-1.5 w-full rounded-lg border border-[#B7D2EA] bg-white px-3 py-2 text-sm text-[#17385f] outline-none focus:border-[#356B9A]"
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      )}

      {/* BOTTOM SECTION */}
      <div className="flex justify-between items-center mt-5 gap-2">
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-md ${
            task.priority === "High"
              ? "bg-red-50 text-red-700"
              : task.priority === "Medium"
              ? "bg-orange-50 text-orange-700"
              : "bg-green-50 text-green-700"
          }`}
        >
          {task.priority}
        </span>

        <span className="text-xs text-slate-500 whitespace-nowrap">
          <CalendarDays size={13} className="inline mr-1" />
          {task.date}
        </span>
      </div>
    </div>
  );
}

export default TaskCard;
