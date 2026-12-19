import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import { API_URL } from "../../../services/config";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [updated, setUpdated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

   const missingRequirements = [];

if (password.length < 8 || password.length > 32)
  missingRequirements.push("8–32 characters");

if (!/[A-Z]/.test(password))
  missingRequirements.push("uppercase letter");

if (!/[a-z]/.test(password))
  missingRequirements.push("lowercase letter");

if (!/[0-9]/.test(password))
  missingRequirements.push("number");

if (!/[!@#$%^&*(),.?":{}|<>]/.test(password))
  missingRequirements.push("special symbol");

if (missingRequirements.length > 0) {
  setError(
    `Password must include: ${missingRequirements.join(", ")}.`
  );
  return;
}

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (!token) {
      setError("Reset token is missing. Please request a new reset link.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: token,
          newPassword: confirmPassword,
        }),
      });

      const body = await response.json().catch(() => ({}));

      if (response.status === 200) {
        setUpdated(true);

        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } else if (response.status === 400) {
        setError(body.message || "Invalid or expired reset token.");
      } else if (response.status === 401) {
        setError(body.message || "Invalid reset link.");
      } else if (response.status === 402) {
        setError(body.message || "Invalid reset link data.");
      } else if (response.status === 500) {
        setError(body.message || "Server error. Please try again later.");
      } else {
        setError(body.message || "Unexpected error occurred.");
      }
    } catch (err) {
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create new password"
      subtitle="Choose a strong password that you haven't used before."
    >
      {updated ? (
        <div className="rounded-2xl border border-green-100 bg-green-50 p-6 text-center">
          <CheckCircle2
            className="mx-auto mb-3 text-green-600"
            size={42}
          />

          <h3 className="text-lg font-semibold text-gray-900">
            Password updated
          </h3>

          <p className="mt-2 text-sm text-gray-600">
            Your password has been updated successfully.
            Redirecting you to login...
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
            >
              {error}
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              New Password
            </label>

            <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
              <Lock size={18} className="text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-gray-700"
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

        <p className="mt-2 text-xs leading-5 text-gray-400">
  8–32 characters, uppercase, lowercase, number and special symbol.
</p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Confirm New Password
            </label>

            <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
              <Lock size={18} className="text-gray-400" />

              <input
                type={showConfirm ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="text-gray-400 hover:text-gray-700"
                aria-label="Toggle confirm password visibility"
              >
                {showConfirm ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Updating Password..." : "Reset Password"}
          </button>
        </form>
      )}

      {!updated && (
        <Link
          to="/login"
          className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#F97316]"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      )}
    </AuthLayout>
  );
}
