import { useState, type ChangeEvent, type FormEvent } from "react";

function useForm(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialValues: Record<string, any>,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  validate?: (values: Record<string, any>) => Record<string, string> | null,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSubmit?: (values: Record<string, any>) => void
) {
  // 1. Create state for form values and errors
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // 2. Create handleChange - updates the right field as the user types
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  }

  // 3. Create handleSubmit - prevents default, runs validation, and calls onSubmit if valid
  function handleSubmit(e?: FormEvent<HTMLFormElement>) {
    if (e && typeof e.preventDefault === "function") e.preventDefault();

    // Run validation (if validate function is provided)
    if (typeof validate === "function") {
      const validationResult = validate(values) || {};
      setErrors(validationResult);

      // If there are validation errors, do not submit
      if (Object.keys(validationResult).length > 0) return;
    } else {
      // clear previous errors when no validator provided
      setErrors({});
    }

    // If there are no errors, call onSubmit(values)
    if (typeof onSubmit === "function") onSubmit(values);
  }

  // 4. Create resetForm - resets form to initial values
  function resetForm() {
    setValues(initialValues);
    setErrors({});
  }

  // 5. Return everything needed by the component
  return { values, handleChange, handleSubmit, resetForm, errors };
}

export default useForm;
