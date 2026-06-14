export default function PaymentPlans() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="uppercase tracking-widest text-[#D4B06A]">
            Payment Options
          </span>

          <h2 className="mt-4 text-5xl font-bold text-[#8B4E34]">
            Flexible Payment Plans
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-gray-600">
            Choose a payment option that suits your
            investment goals and financial planning.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {/* Plan 1 */}
          <div className="rounded-2xl border border-[#D4B06A]/20 bg-[#F8F5F2] p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-[#8B4E34]">
              30 × 40 Plot
            </h3>

            <p className="mt-4 text-gray-600">
              Flexible EMI Plan
            </p>

            <div className="mt-6 text-4xl font-bold text-[#8B4E34]">
              16 Months
            </div>

            <ul className="mt-6 space-y-3">
              <li>✓ Easy Installments</li>
              <li>✓ Clear Documentation</li>
              <li>✓ Secure Investment</li>
              <li>✓ Prime Location</li>
            </ul>
          </div>

          {/* Plan 2 */}
          <div className="rounded-2xl border-2 border-[#D4B06A] bg-[#8B4E34] p-8 text-white shadow-xl">
            <span className="rounded-full bg-[#D4B06A] px-3 py-1 text-sm text-black">
              Most Popular
            </span>

            <h3 className="mt-4 text-2xl font-bold">
              30 × 50 Plot
            </h3>

            <p className="mt-4 text-gray-200">
              Premium Investment
            </p>

            <div className="mt-6 text-4xl font-bold">
              16 Months
            </div>

            <ul className="mt-6 space-y-3">
              <li>✓ Premium Plot Size</li>
              <li>✓ High Appreciation Potential</li>
              <li>✓ Flexible Payment</li>
              <li>✓ Excellent Connectivity</li>
            </ul>
          </div>

          {/* Plan 3 */}
          <div className="rounded-2xl border border-[#D4B06A]/20 bg-[#F8F5F2] p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-[#8B4E34]">
              One-Time Payment
            </h3>

            <p className="mt-4 text-gray-600">
              Best Value Option
            </p>

            <div className="mt-6 text-4xl font-bold text-[#8B4E34]">
              Full Payment
            </div>

            <ul className="mt-6 space-y-3">
              <li>✓ Faster Processing</li>
              <li>✓ Immediate Ownership</li>
              <li>✓ Priority Allocation</li>
              <li>✓ Hassle-Free Purchase</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}