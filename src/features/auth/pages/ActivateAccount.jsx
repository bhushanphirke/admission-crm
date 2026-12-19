
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import { API_URL } from "../../../services/config";

export default function ActivateAccount() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [activated, setActivated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldError, setFieldError] = useState("");

  const validatePassword = (value) => {
    const missingRequirements = [];

    if (value.length < 8 || value.length > 32)
      missingRequirements.push("8–32 characters");

    if (!/[A-Z]/.test(value))
      missingRequirements.push("uppercase letter");

    if (!/[a-z]/.test(value))
      missingRequirements.push("lowercase letter");

    if (!/[0-9]/.test(value))
      missingRequirements.push("number");

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(value))
      missingRequirements.push("special symbol");

    return missingRequirements;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setFieldError("");

    if (password !== confirmPassword) {
      setFieldError("Passwords do not match.");
      return;
    }

    const missingRequirements = validatePassword(password);

    if (missingRequirements.length > 0) {
      setFieldError(
        `Password must include ${missingRequirements.join(", ")}.`
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password: confirmPassword,
          username: `${firstName.trim()} ${lastName.trim()}`,
        }),
      });

      const body = await response.json();

      switch (response.status) {
        case 200:
          setActivated(true);
          setFirstName("");
          setLastName("");
          setEmail("");
          setPassword("");
          setConfirmPassword("");
          break;

        case 400:
          setFieldError("Invalid input. Please check your details.");
          break;

        case 401:
          setError(body.message || "Unauthorized.");
          break;

        case 403:
          setError(body.message || "Access denied.");
          break;

        case 409:
          setError("This email is already registered.");
          break;

        case 500:
          setError("Server error. Please try again later.");
          break;

        default:
          setError(body.message || "Unexpected error. Please try again.");
      }
    } catch (err) {
      if (!navigator.onLine) {
        setError("No internet connection. Please check your network.");
      } else {
        setError("Unable to connect to the server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-transparent px-3 py-3.5 text-sm text-gray-800 outline-none placeholder:text-gray-400";

  return (
    <AuthLayout
      title="Activate your account"
      subtitle="New to MIT University? Enter your details to set up your portal account."
    >
      {activated ? (
        <div className="rounded-2xl border border-green-100 bg-green-50 p-6 text-center">
          <CheckCircle2 className="mx-auto mb-3 text-green-600" size={42} />

          <h3 className="text-lg font-semibold text-gray-900">
            Registration successful
          </h3>

          <p className="mt-2 text-sm text-gray-600">
            Your account has been registered. A verification email has been
            sent to your email address. Please check your inbox.
          </p>

          <Link
            to="/login"
            className="mt-5 inline-block rounded-xl bg-[#F97316] px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600"
          >
            Go to Login
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* First Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              First Name
            </label>

            <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
              <User size={18} className="text-gray-400" />

              <input
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Enter your first name"
                className={inputClass}
              />
            </div>
          </div>

          {/* Last Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Last Name
            </label>

            <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
              <User size={18} className="text-gray-400" />

              <input
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Enter your last name"
                className={inputClass}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              College Email
            </label>

            <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
              <Mail size={18} className="text-gray-400" />

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@mitshillong.edu"
                className={inputClass}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Create Password
            </label>

            <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
              <Lock size={18} className="text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                className={inputClass}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-gray-700"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Confirm Password
            </label>

            <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
              <Lock size={18} className="text-gray-400" />

              <input
                type={showConfirm ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className={inputClass}
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="text-gray-400 hover:text-gray-700"
                aria-label="Toggle confirm password visibility"
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Validation Errors */}
          {fieldError && (
            <p className="text-sm text-red-600">{fieldError}</p>
          )}

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Registering..." : "Activate Account"}
          </button>
        </form>
      )}

      {!activated && (
        <Link
          to="/login"
          className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#F97316]"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      )}
    </AuthLayout>
  );
}
