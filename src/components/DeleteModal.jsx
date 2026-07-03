import { useState } from "react";
import { useUserContext } from "../context/UserContext";

const DeleteModal = ({ user, onClose }) => {
  const { removeUser } = useUserContext();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    await removeUser(user.id);
    setDeleting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-ink/40 p-4">
      <div className="w-full max-w-sm rounded border border-line bg-surface p-6 shadow-xl">
        <h2 className="font-display text-lg font-medium text-ink">Remove this record?</h2>
        <p className="mt-2 text-sm text-muted">
          {user.firstName} {user.lastName} will be removed from the registry. This can't be
          undone.
        </p>
        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="flex-1 rounded bg-rust px-4 py-2.5 text-sm font-medium text-white hover:bg-rust/90 disabled:opacity-60"
          >
            {deleting ? "Removing..." : "Yes, remove"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded border border-line px-4 py-2.5 text-sm text-ink hover:border-pine"
          >
            No, keep
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
