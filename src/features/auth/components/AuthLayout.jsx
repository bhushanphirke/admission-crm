
import logo from "../../../assets/icons/mit-shillong-logo.jpg";
export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-2">
      {/* Left branding panel */}
      <section className="relative flex min-h-[300px] flex-col overflow-hidden bg-gradient-to-br from-[#FF851B] to-[#FF5A00] px-7 py-7 text-white sm:px-12 lg:min-h-screen lg:px-16 lg:py-10">

        {/* College Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1.5">
            <img
              src = "/src/assets/icons/mit-shillong-logo.jpg"
              alt="MIT University Logo"
              className="h-full w-full object-contain"
            />
          </div>

          <div>
            <h2 className="text-lg font-bold">MIT University</h2>
            <p className="text-sm text-white/80">Shillong</p>
          </div>
        </div>

        {/* Main branding content */}
        <div className="flex flex-1 flex-col justify-center py-10 lg:py-0">

          {/* College Campus Image */}
          <div className="mb-8 h-40 w-40 overflow-hidden rounded-3xl border border-white/30 bg-white/15 shadow-lg">
            <img
              src="/src/assets/images/image.png"
              alt="MIT University Campus"
              className="h-full w-full object-cover"
            />
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-white/80">
            MIT University Shillong
          </p>

          <h1 className="max-w-lg text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Sustainability Centered University
          </h1>

          <p className="mt-5 max-w-md text-sm leading-7 text-white/85 sm:text-base">
            Empowering students through education, innovation and a
            sustainable future. Access your university portal securely.
          </p>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-5 text-xs text-white/80">
          <span>Academic Year 2026–27</span>
          <span>Student & Faculty Portal</span>
        </div>

        {/* Decorative circles */}
        <div className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full border border-white/15" />
        <div className="pointer-events-none absolute -bottom-16 -right-12 h-52 w-52 rounded-full border border-white/15" />
      </section>

      {/* Right form panel */}
      <section className="relative flex min-h-[500px] items-center justify-center px-6 py-12 sm:px-12 lg:min-h-screen">
        <div className="w-full max-w-[440px]">

          <div className="mb-9">
            <div className="mb-3 inline-flex rounded-xl bg-orange-50 px-3 py-2 text-sm font-semibold text-[#F97316]">
              MIT University
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              {title}
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              {subtitle}
            </p>
          </div>

          {children}

          <p className="mt-12 text-center text-xs text-gray-400">
            © 2026 MIT University Shillong. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
}
