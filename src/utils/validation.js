const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateUserForm = (values) => {
  const errors = {};

  if (!values.firstName?.trim()) {
    errors.firstName = "First name is required";
  }

  if (!values.lastName?.trim()) {
    errors.lastName = "Last name is required";
  }

  if (!values.email?.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Email is invalid";
  }

  if (!values.department?.trim()) {
    errors.department = "Department is required";
  }

  return errors;
};

export const isValid = (errors) => Object.keys(errors).length === 0;
