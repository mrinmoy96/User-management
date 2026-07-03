import { useState } from "react";
import { useUserContext } from "../context/UserContext";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import FilterModal from "../components/FilterModal";
import UserTable from "../components/UserTable";
import Pagination from "../components/Pagination";
import UserForm from "../components/UserForm";
import DeleteModal from "../components/DeleteModal";
import Loader from "../components/Loader";
import ErrorState from "../components/Error";
import Toast from "../components/Toast";

const Dashboard = () => {
  const {
    users,
    totalCount,
    loading,
    error,
    reload,
    page,
    setPage,
    pageSize,
    setPageSize,
    totalPages,
    toast,
    setToast,
  } = useUserContext();

  const [formState, setFormState] = useState(null); // { mode: 'add' | 'edit', user? }
  const [deleteTarget, setDeleteTarget] = useState(null);

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <SearchBar />
          <FilterModal />
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            {totalCount} {totalCount === 1 ? "record" : "records"}
          </p>
          <button
            type="button"
            onClick={() => setFormState({ mode: "add" })}
            className="rounded bg-pine px-4 py-2.5 text-sm font-medium text-white hover:bg-pine-dark"
          >
            + Add User
          </button>
        </div>

        <div className="mt-4">
          {loading ? (
            <Loader />
          ) : error ? (
            <ErrorState message={error} onRetry={reload} />
          ) : (
            <>
              <UserTable
                users={users}
                onEdit={(user) => setFormState({ mode: "edit", user })}
                onDelete={(user) => setDeleteTarget(user)}
              />
              {totalCount > 0 && (
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  pageSize={pageSize}
                  setPage={setPage}
                  setPageSize={setPageSize}
                  totalCount={totalCount}
                />
              )}
            </>
          )}
        </div>
      </main>

      {formState && (
        <UserForm
          mode={formState.mode}
          user={formState.user}
          onClose={() => setFormState(null)}
        />
      )}

      {deleteTarget && (
        <DeleteModal user={deleteTarget} onClose={() => setDeleteTarget(null)} />
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
};

export default Dashboard;
