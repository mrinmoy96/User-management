import UserRow from "./UserRow";

const UserTable = ({ users, onEdit, onDelete }) => {
  if (users.length === 0) {
    return (
      <div className="rounded border border-dashed border-line bg-surface px-6 py-16 text-center">
        <p className="font-display text-lg text-ink">No records match</p>
        <p className="mt-1 text-sm text-muted">
          Adjust your search or filters, or add a new user to the registry.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded border border-line bg-surface">
      <table className="hidden w-full sm:table">
        <thead>
          <tr className="border-b border-line bg-paper">
            <th className="px-4 py-3 text-left font-mono text-xs uppercase tracking-widest text-muted">
              ID
            </th>
            <th className="px-4 py-3 text-left font-mono text-xs uppercase tracking-widest text-muted">
              First name
            </th>
            <th className="px-4 py-3 text-left font-mono text-xs uppercase tracking-widest text-muted">
              Last name
            </th>
            <th className="px-4 py-3 text-left font-mono text-xs uppercase tracking-widest text-muted">
              Email
            </th>
            <th className="px-4 py-3 text-left font-mono text-xs uppercase tracking-widest text-muted">
              Department
            </th>
            <th className="px-4 py-3 text-right font-mono text-xs uppercase tracking-widest text-muted">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <UserRow key={user.id} user={user} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </tbody>
      </table>

      <div className="space-y-3 p-3 sm:hidden">
        {users.map((user) => (
          <UserRow key={user.id} user={user} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
};

export default UserTable;
