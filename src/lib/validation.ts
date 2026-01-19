import * as Yup from "yup";

/**
 * Common validation schemas using Yup
 * Usage: Import and use in your forms with Formik
 */

// Email validation
export const emailSchema = Yup.string()
  .email("Invalid email address")
  .required("Email is required");

// Password validation (minimum 8 characters)
export const passwordSchema = Yup.string()
  .min(8, "Password must be at least 8 characters")
  .required("Password is required");

// Strong password validation
export const strongPasswordSchema = Yup.string()
  .min(8, "Password must be at least 8 characters")
  .matches(/[a-z]/, "Password must contain at least one lowercase letter")
  .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
  .matches(/[0-9]/, "Password must contain at least one number")
  .matches(
    /[@$!%*?&#]/,
    "Password must contain at least one special character"
  )
  .required("Password is required");

// Phone number validation (basic)
export const phoneSchema = Yup.string()
  .matches(/^[0-9+\-\s()]+$/, "Invalid phone number format")
  .min(10, "Phone number must be at least 10 digits")
  .required("Phone number is required");

// URL validation
export const urlSchema = Yup.string()
  .url("Invalid URL format")
  .required("URL is required");

// Required field
export const requiredSchema = Yup.string().required("This field is required");

// Number validation
export const numberSchema = Yup.number()
  .typeError("Must be a number")
  .required("This field is required");

// Positive number validation
export const positiveNumberSchema = Yup.number()
  .typeError("Must be a number")
  .positive("Must be a positive number")
  .required("This field is required");

/**
 * Example usage in a form:
 *
 * const loginSchema = Yup.object({
 *   email: emailSchema,
 *   password: passwordSchema,
 * });
 *
 * const formik = useFormik({
 *   initialValues: { email: '', password: '' },
 *   validationSchema: loginSchema,
 *   onSubmit: (values) => { ... },
 * });
 */
