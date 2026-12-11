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

export default function ActivateAccount() {
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [activated, setActivated] = useState(false);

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
    setActivated(true);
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
            Activation submitted
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            Your frontend demo account activation is complete.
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
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Student / Employee ID
            </label>
            <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
              <User size={18} className="text-gray-400" />
              <input
                required
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="Enter your ID"
                className={inputClass}
              />
            </div>
          </div>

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

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Create Password
            </label>
            <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
              <Lock size={18} className="text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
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

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5"
          >
            Activate Account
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