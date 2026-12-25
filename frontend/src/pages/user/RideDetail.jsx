import { useLocation, useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";

function RideDetail() {
  const navigate = useNavigate();
  const location = useLocation();

  const ride = location.state?.ride;

  if (!ride) {
    return (
      <>
        <Navbar accountType="user" />

        <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
          <section className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-2xl">
              🚕
            </div>

            <h1 className="mt-4 text-xl font-bold text-gray-900">
              Ride not found
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              This ride information is no longer available.
            </p>

            <button
              type="button"
              onClick={() => navigate("/users/profile/rides")}
              className="mt-6 w-full rounded-xl bg-rose-500 px-4 py-3 font-semibold text-white"
            >
              Back to Ride History
            </button>
          </section>
        </main>
      </>
    );
  }

  const vehicleName =
    ride.vehicleType === "bike"
      ? "Nova Bike"
      : ride.vehicleType === "auto"
      ? "Nova Auto"
      : "Nova Go";

  const formatTime = (date) => {
    if (!date) return "--";

    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      <Navbar accountType="user" />

      <main className="min-h-screen bg-gray-50 px-4 py-8">
        <section className="mx-auto max-w-2xl">
          <button
            type="button"
            onClick={() => navigate("/users/profile/rides")}
            className="mb-5 text-sm font-semibold text-gray-500 hover:text-rose-500"
          >
            ← Back to Ride History
          </button>

          <section className="overflow-hidden rounded-3xl bg-white shadow-sm">

            {/* HEADER */}
            <div className="bg-gradient-to-r from-rose-500 to-rose-400 p-7 text-white">
              <p className="text-sm text-rose-100">
                Ride Receipt
              </p>

              <div className="mt-2 flex items-center justify-between">
                <h1 className="text-2xl font-bold">
                  {vehicleName}
                </h1>

                <span className="text-3xl">
                  {ride.vehicleType === "bike"
                    ? "🏍️"
                    : ride.vehicleType === "auto"
                    ? "🛺"
                    : "🚕"}
                </span>
              </div>

              <p className="mt-2 text-sm text-rose-100">
                {ride.createdAt
                  ? new Date(ride.createdAt).toLocaleDateString()
                  : "Date unavailable"}
              </p>
            </div>

            <div className="p-6 sm:p-8">

              {/* ROUTE */}
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
                  Journey
                </h2>

                <div className="mt-5 space-y-5">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="h-3 w-3 rounded-full bg-rose-500" />

                      <span className="mt-1 h-12 border-l border-dashed border-gray-300" />
                    </div>

                    <div className="flex-1">
                      <p className="text-xs text-gray-400">
                        Pickup
                      </p>

                      <p className="mt-1 font-semibold text-gray-900">
                        {ride.pickup}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {formatTime(ride.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div>
                      <span className="block h-3 w-3 rounded-full border-2 border-rose-500 bg-white" />
                    </div>

                    <div className="flex-1">
                      <p className="text-xs text-gray-400">
                        Destination
                      </p>

                      <p className="mt-1 font-semibold text-gray-900">
                        {ride.destination}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        —
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CAPTAIN */}
              {ride.captain && (
                <div className="mt-8 rounded-2xl bg-gray-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Captain
                  </p>

                  <p className="mt-2 font-semibold text-gray-900">
                    {ride.captain.name}
                  </p>

                  {ride.captain.phone && (
                    <p className="mt-1 text-sm text-gray-500">
                      {ride.captain.phone}
                    </p>
                  )}
                </div>
              )}

              {/* BILL */}
              <div className="mt-8">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
                  Payment
                </h2>

                <div className="mt-4 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      Fare
                    </span>

                    <span className="font-semibold text-gray-900">
                      ₹{ride.fare}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      Paid by
                    </span>

                    <span className="font-semibold text-gray-900">
                      Cash
                    </span>
                  </div>

                  <div className="border-t border-gray-100 pt-4">
                    <div className="flex justify-between">
                      <span className="font-semibold text-gray-900">
                        Total
                      </span>

                      <span className="text-xl font-bold text-gray-900">
                        ₹{ride.fare}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* STATUS */}
              <div className="mt-7">
                <span
                  className={`inline-block rounded-full px-4 py-2 text-sm font-semibold ${
                    ride.status === "completed"
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-500"
                  }`}
                >
                  {ride.status === "completed"
                    ? "Completed"
                    : "Cancelled"}
                </span>
              </div>

              <button
                type="button"
                className="mt-6 w-full rounded-xl border border-gray-200 px-4 py-3 font-semibold text-gray-700 transition hover:border-rose-300 hover:bg-rose-50"
              >
                ↓ Download Receipt
              </button>
            </div>
          </section>
        </section>
      </main>
    </>
  );
}

export default RideDetail;