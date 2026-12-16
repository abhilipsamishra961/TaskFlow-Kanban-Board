
import { useEffect } from "react";
import { X, Plus, ClipboardList } from "lucide-react";

function TaskModal({
  showForm,
  editingTask,
  formData,
  handleChange,
  handleAddTask,
  setShowForm,
  teamMembers = [],
}) {
  useEffect(() => {
    if (!showForm) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showForm]);

  if (!showForm) return null;

  const controlStyle =
    "w-full bg-white border border-[#B7D2EA] rounded-xl px-4 text-sm text-[#17385f] placeholder:text-slate-400 outline-none focus:border-[#356B9A] focus:ring-2 focus:ring-[#356B9A]/20 transition-all";
  const inputStyle = `${controlStyle} h-11 max-[359px]:px-2 max-[359px]:text-xs`;
  const textareaStyle =
    `${controlStyle} h-[100px] py-3 resize-none max-[359px]:px-2 max-[359px]:text-xs`;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">

      <div className="w-full max-w-[640px] max-h-[calc(100vh-2rem)] overflow-hidden bg-white border border-[#B7D2EA] rounded-2xl p-6 shadow-2xl">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#DCEBFA] text-[#356B9A] flex items-center justify-center">
              <ClipboardList size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#17385f]">
                {editingTask ? "Edit Task" : "Add New Task"}
              </h2>

              <p className="text-xs text-slate-500 mt-1">
                {editingTask
                  ? "Update your task details"
                  : "Create a new task for your project"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="text-slate-500 hover:text-[#17385f] hover:bg-slate-100 p-2 rounded-lg transition"
          >
            <X size={21} />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleAddTask} className="space-y-4">

          {/* TASK TITLE */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Task Title
            </label>

            <input
              type="text"
              name="title"
              placeholder="Enter task title"
              value={formData.title}
              onChange={handleChange}
              required
              className={inputStyle}
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Description
            </label>

            <textarea
              name="description"
              placeholder="Enter task description"
              value={formData.description}
              onChange={handleChange}
              className={textareaStyle}
            />
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            {/* PRIORITY */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Priority
              </label>

              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className={inputStyle}
                style={{ colorScheme: "light" }}
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>
            </div>

            {/* DUE DATE */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Due Date
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={inputStyle}
                style={{ colorScheme: "light" }}
              />
            </div>

            {/* CATEGORY */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Category
              </label>

              <select
                name="tag"
                value={formData.tag}
                onChange={handleChange}
                className={inputStyle}
                style={{ colorScheme: "light" }}
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Design">Design</option>
                <option value="Testing">Testing</option>
                <option value="Setup">Setup</option>
              </select>
            </div>

            {/* ASSIGNEE */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Assigned To
              </label>

              <select
                name="assignee"
                value={formData.assignee}
                onChange={handleChange}
                className={inputStyle}
                style={{ colorScheme: "light" }}
              >
                <option value="admin">Admin</option>
                {teamMembers.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
                <option value="">Unassigned</option>
              </select>
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-[#356B9A] hover:bg-[#2D5A82] text-white rounded-xl py-3 font-semibold text-sm shadow-lg shadow-blue-900/20 transition-all duration-300"
          >
            <Plus size={18} />
            {editingTask ? "Update Task" : "Add Task"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default TaskModal;
