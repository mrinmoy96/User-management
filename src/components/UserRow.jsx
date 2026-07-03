import { formatId } from "../utils/helpers";

const DEPT_TINTS = {
  IT: "bg-pine-light text-pine-dark",
  HR: "bg-amber-light text-amber",
  Finance: "bg-rust-light text-rust",
  Marketing: "bg-pine-light text-pine-dark",
  Sales: "bg-amber-light text-amber",
};

const DeptChip = ({ department }) => (
  <span
    className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${
      DEPT_TINTS[department] || "bg-line text-muted"
    }`}
  >
    {department}
  </span>
);

const UserRow = ({ user, onEdit, onDelete }) => {
  return (
    <>
      {/* Desktop row */}
      <tr className="hidden border-b border-line last:border-0 hover:bg-paper sm:table-row">
        <td className="px-4 py-3 font-mono text-xs text-muted">{formatId(user.id)}</td>
        <td className="px-4 py-3 text-sm text-ink">{user.firstName}</td>
        <td className="px-4 py-3 text-sm text-ink">{user.lastName}</td>
        <td className="px-4 py-3 text-sm text-muted">{user.email}</td>
        <td className="px-4 py-3">
          <DeptChip department={user.department} />
        </td>
        <td className="px-4 py-3 text-right">
          <button
            type="button"
            onClick={() => onEdit(user)}
            className="mr-3 text-sm text-pine hover:underline"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(user)}
            className="text-sm text-rust hover:underline"
          >
            Delete
          </button>
        </td>
      </tr>

      {/* Mobile card */}
      <div className="block rounded border border-line bg-surface p-4 sm:hidden">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-xs text-muted">{formatId(user.id)}</p>
            <p className="mt-0.5 font-medium text-ink">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-sm text-muted">{user.email}</p>
          </div>
          <DeptChip department={user.department} />
        </div>
        <div className="mt-3 flex gap-4 border-t border-line pt-3">
          <button type="button" onClick={() => onEdit(user)} className="text-sm text-pine">
            Edit
          </button>
          <button type="button" onClick={() => onDelete(user)} className="text-sm text-rust">
            Delete
          </button>
        </div>
      </div>
    </>
  );
};

export default UserRow;
