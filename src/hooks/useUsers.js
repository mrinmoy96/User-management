import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchUsers, createUser, updateUser, deleteUser } from "../services/api";
import { normalizeUser } from "../utils/helpers";

const EMPTY_FILTERS = { firstName: "", lastName: "", email: "", department: "" };

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("firstName");
  const [sortDir, setSortDir] = useState("asc");
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState(EMPTY_FILTERS);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type, key: Date.now() });
  }, []);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers();
      setUsers(data.map((u, i) => normalizeUser(u, i)));
    } catch (err) {
      setError("Unable to load users.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const addUser = useCallback(
    async (form) => {
      try {
        const res = await createUser(form);
        const newId = res?.id ?? Math.max(0, ...users.map((u) => u.id)) + 1;
        const newUser = normalizeUser({ ...form, id: newId });
        setUsers((prev) => [newUser, ...prev]);
        showToast("User added successfully.");
        return { ok: true };
      } catch (err) {
        showToast("Failed to add user.", "error");
        return { ok: false };
      }
    },
    [users, showToast]
  );

  const editUser = useCallback(
    async (id, form) => {
      try {
        await updateUser(id, form);
        setUsers((prev) =>
          prev.map((u) => (u.id === id ? normalizeUser({ ...form, id }) : u))
        );
        showToast("User updated successfully.");
        return { ok: true };
      } catch (err) {
        showToast("Failed to update user.", "error");
        return { ok: false };
      }
    },
    [showToast]
  );

  const removeUser = useCallback(
    async (id) => {
      try {
        await deleteUser(id);
        setUsers((prev) => prev.filter((u) => u.id !== id));
        showToast("User deleted successfully.");
        return { ok: true };
      } catch (err) {
        showToast("Failed to delete user.", "error");
        return { ok: false };
      }
    },
    [showToast]
  );

  const applyFilters = useCallback(() => {
    setAppliedFilters(filters);
    setPage(1);
  }, [filters]);

  const resetFilters = useCallback(() => {
    setFilters(EMPTY_FILTERS);
    setAppliedFilters(EMPTY_FILTERS);
    setPage(1);
  }, []);

  const filteredSorted = useMemo(() => {
    const q = search.trim().toLowerCase();

    let result = users.filter((u) => {
      const matchesSearch =
        !q ||
        u.firstName.toLowerCase().includes(q) ||
        u.lastName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q);

      const matchesFilters =
        (!appliedFilters.firstName ||
          u.firstName.toLowerCase().includes(appliedFilters.firstName.toLowerCase())) &&
        (!appliedFilters.lastName ||
          u.lastName.toLowerCase().includes(appliedFilters.lastName.toLowerCase())) &&
        (!appliedFilters.email ||
          u.email.toLowerCase().includes(appliedFilters.email.toLowerCase())) &&
        (!appliedFilters.department ||
          u.department.toLowerCase().includes(appliedFilters.department.toLowerCase()));

      return matchesSearch && matchesFilters;
    });

    result = [...result].sort((a, b) => {
      let av, bv;
      if (sortBy === "name") {
        av = `${a.firstName} ${a.lastName}`.toLowerCase();
        bv = `${b.firstName} ${b.lastName}`.toLowerCase();
      } else {
        av = (a[sortBy] || "").toLowerCase();
        bv = (b[sortBy] || "").toLowerCase();
      }
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [users, search, appliedFilters, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredSorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredSorted.slice(start, start + pageSize);
  }, [filteredSorted, currentPage, pageSize]);

  return {
    users: paginated,
    totalCount: filteredSorted.length,
    loading,
    error,
    reload: loadUsers,

    search,
    setSearch,
    sortBy,
    setSortBy,
    sortDir,
    setSortDir,

    filters,
    setFilters,
    applyFilters,
    resetFilters,

    page: currentPage,
    setPage,
    pageSize,
    setPageSize,
    totalPages,

    addUser,
    editUser,
    removeUser,

    toast,
    setToast,
    showToast,
  };
};
