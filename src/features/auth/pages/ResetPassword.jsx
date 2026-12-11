import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Lock, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import AuthLayout from "../components/AuthLayout";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [updated, setUpdated] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.length < 8) {
      alert("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    // Frontend demo only
    setUpdated(true);
  };

  return (
    <AuthLayout
      title="Create new password"
      subtitle="Choose a strong password that you haven't used before."
    >
      {updated ? (
        <div className="rounded-2xl border border-green-100 bg-green-50 p-6 text-center">
          <CheckCircle2 className="mx-auto mb-3 text-green-600" size={42} />
          <h3 className="text-lg font-semibold text-gray-900">
            Password updated
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            Your demo password has been updated successfully.
          </p>
          <Link
            to="/login"
            className="mt-5 inline-block rounded-xl bg-[#F97316] px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600"
          >
            Go to Login
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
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
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-400">
              Use at least 8 characters.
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
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5"
          >
            Reset Password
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