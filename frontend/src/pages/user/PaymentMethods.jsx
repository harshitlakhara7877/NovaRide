import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";

function PaymentMethods() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar accountType="user" />

      <main className="min-h-screen bg-gray-50 px-4 py-8">
        <section className="mx-auto max-w-2xl">
          <button
            type="button"
            onClick={() => navigate("/users/profile")}
            className="mb-5 text-sm font-semibold text-gray-500 hover:text-rose-500"
          >
            ← Back to Profile
          </button>

          <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h1 className="text-2xl font-bold text-gray-900">
              Payment Methods
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Choose how you want to pay for your rides.
            </p>

            <div className="mt-7 space-y-4">

              {/* CASH */}
              <div className="flex items-center justify-between rounded-2xl border-2 border-rose-400 bg-rose-50 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-xl">
                    ₹
                  </div>

                  <div>
                    <p className="font-semibold text-gray-900">
                      Cash
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay with cash
                    </p>
                  </div>
                </div>

                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-500 text-sm text-white">
                  ✓
                </div>
              </div>

              {/* CARD */}
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-2xl border border-gray-200 p-5 text-left transition hover:border-rose-300 hover:bg-rose-50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-700">
                    V
                  </div>

                  <div>
                    <p className="font-semibold text-gray-900">
                      Visa
                    </p>

                    <p className="text-sm text-gray-500">
                      Add a card
                    </p>
                  </div>
                </div>

                <span className="text-gray-400">›</span>
              </button>

              {/* UPI */}
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-2xl border border-gray-200 p-5 text-left transition hover:border-rose-300 hover:bg-rose-50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 font-bold text-orange-500">
                    U
                  </div>

                  <div>
                    <p className="font-semibold text-gray-900">
                      UPI
                    </p>

                    <p className="text-sm text-gray-500">
                      Add a UPI account
                    </p>
                  </div>
                </div>

                <span className="text-gray-400">›</span>
              </button>

              <div className="rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
                Card and UPI persistence will be added when the
                payment backend is implemented.
              </div>
            </div>
          </section>
        </section>
      </main>
    </>
  );
}

export default PaymentMethods;