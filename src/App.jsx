import { useEffect } from "react";
import { useForm } from "react-hook-form";

export default function App() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting, isValid }
  } = useForm({
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "",
      terms: false
    }
  });

  const password = watch("password");
  const allValues = watch();

  // Auto-focus full name on mount
  useEffect(() => {
    document.getElementById("fullName")?.focus();
  }, []);

  // Draft caching with localStorage
  useEffect(() => {
    const subscription = watch((value) => {
      localStorage.setItem("formDraft", JSON.stringify(value));
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  // Load saved draft on mount
  useEffect(() => {
    const saved = localStorage.getItem("formDraft");
    if (saved) {
      const parsed = JSON.parse(saved);
      Object.keys(parsed).forEach((key) => {
        setValue(key, parsed[key]);
      });
    }
  }, [setValue]);

  const onSubmit = async (data) => {
    console.log("Submitting:", data);

    // simulate API delay
    await new Promise((res) => setTimeout(res, 2000));

    localStorage.removeItem("formDraft");
    reset();

    alert("Registration Successful!");
  };

  return (
    <div className="container">
      <h1>User Registration Form</h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        {/* FULL NAME */}
        <div>
          <label>Full Name</label>
          <input
            id="fullName"
            {...register("fullName", {
              required: "Full name is required",
              minLength: {
                value: 3,
                message: "Minimum 3 characters required"
              }
            })}
          />
          <p className="error">{errors.fullName?.message}</p>
        </div>

        {/* EMAIL */}
        <div>
          <label>Email</label>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email format"
              }
            })}
          />
          <p className="error">{errors.email?.message}</p>
        </div>

        {/* PASSWORD */}
        <div>
          <label>Password</label>
          <input
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Minimum 8 characters required"
              },
              validate: (value) =>
                /[A-Z]/.test(value) &&
                /[a-z]/.test(value) &&
                /\d/.test(value) ||
                "Must contain uppercase, lowercase, and number"
            })}
          />
          <p className="error">{errors.password?.message}</p>
        </div>

        {/* CONFIRM PASSWORD */}
        <div>
          <label>Confirm Password</label>
          <input
            type="password"
            {...register("confirmPassword", {
              required: "Please confirm password",
              validate: (value) =>
                value === password || "Passwords do not match"
            })}
          />
          <p className="error">{errors.confirmPassword?.message}</p>
        </div>

        {/* ROLE */}
        <div>
          <label>Role</label>
          <select
            {...register("role", {
              required: "Role is required"
            })}
          >
            <option value="">Select a role...</option>
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="pm">Product Manager</option>
          </select>
          <p className="error">{errors.role?.message}</p>
        </div>

        {/* TERMS */}
        <div>
          <label>
            <input
              type="checkbox"
              {...register("terms", {
                required: "You must accept terms"
              })}
            />
            I agree to Terms & Conditions
          </label>
          <p className="error">{errors.terms?.message}</p>
        </div>

        {/* SUBMIT BUTTON */}
        <button type="submit" disabled={isSubmitting || !isValid}>
          {isSubmitting ? "Registering..." : "Register"}
        </button>

      </form>
    </div>
  );
}