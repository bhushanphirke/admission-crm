import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, CheckCircle2 } from "lucide-react";
import AuthLayout from "../components/AuthLayout";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Frontend demo only
    setSubmitted(true);
  };

  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="No worries. Enter your college email address and we'll help you reset your password."
    >
      {submitted ? (
        <div className="rounded-2xl border border-green-100 bg-green-50 p-6 text-center">
          <CheckCircle2 className="mx-auto mb-3 text-green-600" size={42} />
          <h3 className="text-lg font-semibold text-gray-900">
            Request submitted
          </h3>
          <p className="mt-2 text-sm leading-6 text-gray-600">
            If an account exists for <strong>{email}</strong>, password reset
            instructions will be sent to it.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-5 text-sm font-semibold text-[#F97316] hover:underline"
          >
            Try another email
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              College Email
            </label>
            <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
              <Mail size={18} className="text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@mitshillong.edu"
                className="w-full bg-transparent px-3 py-3.5 text-sm text-gray-800 outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:shadow-orange-500/30"
          >
            <Link
  to="/reset-password"
  className="font-semibold text-orange-600 hover:text-orange-700"
>
  Go to Reset Password
</Link>
          </button>
        </form>
      )}

      <Link
        to="/login"
        className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-[#F97316]"
      >
        <ArrowLeft size={16} />
        Back to Login
      </Link>
    </AuthLayout>
  );
}