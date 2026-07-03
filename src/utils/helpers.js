export const DEPARTMENTS = ["IT", "HR", "Finance", "Marketing", "Sales"];

/**
 * JSONPlaceholder returns a single "name" field and has no department.
 * We split the name into first/last, and derive a department deterministically
 * from the user's id so the assignment stays stable across re-fetches.
 */
export const normalizeUser = (rawUser, indexFallback = 0) => {
  const nameParts = (rawUser.name || "").trim().split(" ");
  const firstName = nameParts[0] || "";
  const lastName = nameParts.slice(1).join(" ") || "";
  const idForDept =
    typeof rawUser.id === "number" ? rawUser.id : indexFallback + 1;

  return {
    id: rawUser.id,
    firstName: rawUser.firstName || firstName,
    lastName: rawUser.lastName || lastName,
    email: rawUser.email || "",
    department:
      rawUser.department || DEPARTMENTS[(idForDept - 1) % DEPARTMENTS.length],
  };
};

export const formatId = (id) => String(id).padStart(4, "0");

export const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};
