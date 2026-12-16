import { useState } from "react";
import { CircleUserRound, Pencil, Plus, Trash2, X } from "lucide-react";

const emptyMember = { name: "", email: "" };

function TeamMembers({
  members,
  tasks = [],
  onAddMember,
  onUpdateMember,
  onDeleteMember,
}) {
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [formData, setFormData] = useState(emptyMember);

  const openAddForm = () => {
    setEditingMember(null);
    setFormData(emptyMember);
    setShowForm(true);
  };

  const openEditForm = (member) => {
    setEditingMember(member);
    setFormData({ name: member.name, email: member.email });
    setShowForm(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (editingMember) {
      onUpdateMember({ ...editingMember, ...formData });
    } else {
      onAddMember({
        ...formData,
        id: `member-${Date.now()}`,
      });
    }

    setShowForm(false);
    setEditingMember(null);
    setFormData(emptyMember);
  };

  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#102A4C]">
            Workspace Members
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            {members.length} team member{members.length === 1 ? "" : "s"}
          </p>
        </div>
        <button
          type="button"
          onClick={openAddForm}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#356B9A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2D5A82]"
        >
          <Plus size={18} />
          Add Member
        </button>
      </div>

      <p className="mb-4 rounded-xl border border-[#B7D2EA] bg-[#DCEBFA]/50 px-4 py-3 text-sm text-[#356B9A]">
        Frontend prototype only. Role switching is a preview; member and task changes reset on refresh.
      </p>

      {members.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {members.map((member) => {
            const assignedTasks = tasks.filter(
              (task) => task.assignee === member.id
            );
            const completedTasks = assignedTasks.filter(
              (task) => task.status === "Done"
            ).length;

            return (
              <article
                key={member.id}
                className="rounded-2xl border-2 border-[#4B83B5] bg-white p-5 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DCEBFA] text-[#356B9A]">
                    <CircleUserRound size={25} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold text-slate-900">
                      {member.name}
                    </h3>
                    <p className="mt-1 truncate text-sm text-slate-500">
                      {member.email}
                    </p>
                    <span className="mt-3 inline-flex rounded-full bg-[#DCEBFA] px-2.5 py-1 text-xs font-medium text-[#356B9A]">
                      {member.isDemo ? "Sample Team Member" : "Team Member"}
                    </span>
                    <p className="mt-2 text-xs text-slate-500">
                      {assignedTasks.length} assigned · {completedTasks} completed
                    </p>
                  </div>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Assigned Tasks
                  </h4>
                  {assignedTasks.length > 0 ? (
                    <ul className="mt-2 max-h-40 space-y-2 overflow-y-auto">
                      {assignedTasks.map((task) => (
                        <li
                          key={task.id}
                          className="flex items-start justify-between gap-3 rounded-lg bg-[#DCEBFA]/50 px-3 py-2"
                        >
                          <span className="min-w-0 break-words text-sm text-slate-700">
                            {task.title}
                          </span>
                          <span className="shrink-0 rounded-full bg-white px-2 py-1 text-[11px] font-medium text-[#356B9A]">
                            {task.status}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-slate-400">
                      No tasks assigned yet
                    </p>
                  )}
                </div>
                <div className="mt-4 flex justify-end gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => openEditForm(member)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-[#356B9A] hover:bg-[#DCEBFA]"
                  >
                    <Pencil size={15} />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteMember(member.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border-2 border-dashed border-[#B7D2EA] bg-[#DCEBFA]/30 p-10 text-center">
          <CircleUserRound className="mx-auto text-[#4B83B5]" size={34} />
          <h3 className="mt-3 font-semibold text-slate-800">
            No team members yet
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Add a member to assign tasks and track team progress.
          </p>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#B7D2EA] bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#17385f]">
                  {editingMember ? "Edit Team Member" : "Add Team Member"}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Member role will be Team Member.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close member form"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                Name
                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({ ...formData, name: event.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#B7D2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#356B9A] focus:ring-2 focus:ring-[#DCEBFA]"
                  placeholder="Enter member name"
                />
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(event) =>
                    setFormData({ ...formData, email: event.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#B7D2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#356B9A] focus:ring-2 focus:ring-[#DCEBFA]"
                  placeholder="name@example.com"
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#356B9A] py-3 text-sm font-semibold text-white transition hover:bg-[#2D5A82]"
              >
                {editingMember ? "Save Changes" : "Add Member"}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default TeamMembers;
