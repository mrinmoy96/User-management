import { useState } from "react";
import { validateUserForm, isValid } from "../utils/validation";
import { DEPARTMENTS } from "../utils/helpers";
import { useUserContext } from "../context/UserContext";

const UserForm = ({ mode, user, onClose }) => {
  const { addUser, editUser } = useUserContext();
  const [form, setForm] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    department: user?.department || DEPARTMENTS[0],
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateUserForm(form);
    setErrors(validationErrors);
    if (!isValid(validationErrors)) return;

    setSubmitting(true);
    const result =
      mode === "edit" ? await editUser(user.id, form) : await addUser(form);
    setSubmitting(false);

    if (result.ok) onClose();
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-ink/40 p-4">
      <div className="w-full max-w-md rounded border border-line bg-surface p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl font-medium text-ink">
            {mode === "edit" ? "Edit record" : "New record"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-muted hover:text-ink"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Field
            label="First name"
            value={form.firstName}
            onChange={handleChange("firstName")}
            error={errors.firstName}
          />
          <Field
            label="Last name"
            value={form.lastName}
            onChange={handleChange("lastName")}
            error={errors.lastName}
          />
          <Field
            label="Email"
            type="email"
            value={form.email}
            onChange={handleChange("email")}
            error={errors.email}
          />
          <label className="block">
            <span className="mb-1 block text-xs text-muted">Department</span>
            <select
              value={form.department}
              onChange={handleChange("department")}
              className="w-full rounded border border-line bg-surface px-3 py-2.5 text-sm text-ink focus:border-pine"
            >
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 rounded bg-pine px-4 py-2.5 text-sm font-medium text-white hover:bg-pine-dark disabled:opacity-60"
            >
              {submitting ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded border border-line px-4 py-2.5 text-sm text-ink hover:border-pine"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Field = ({ label, value, onChange, error, type = "text" }) => (
  <label className="block">
    <span className="mb-1 block text-xs text-muted">{label}</span>
    <input
      type={type}
      value={value}
      onChange={onChange}
      className={`w-full rounded border bg-surface px-3 py-2.5 text-sm text-ink focus:border-pine ${
        error ? "border-rust" : "border-line"
      }`}
    />
    {error && <span className="mt-1 block text-xs text-rust">{error}</span>}
  </label>
);

export default UserForm;
