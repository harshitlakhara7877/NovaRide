import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";
import { getRideHistory } from "../../services/userRide";

function RideHistory() {
  const navigate = useNavigate();

  const [rides, setRides] = useState([]);
  const [activeTab, setActiveTab] = useState("completed");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getRideHistory();

        setRides(data.rides || []);
      } catch (errorData) {
        console.error("Ride history error:", errorData);

        setError(
          errorData.message || "Unable to load ride history."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const filteredRides = useMemo(() => {
    return rides.filter((ride) => ride.status === activeTab);
  }, [rides, activeTab]);

  const getVehicleName = (vehicleType) => {
    if (vehicleType === "bike") return "Nova Bike";
    if (vehicleType === "auto") return "Nova Auto";
    return "Nova Go";
  };

  const getVehicleIcon = (vehicleType) => {
    if (vehicleType === "bike") return "🏍️";
    if (vehicleType === "auto") return "🛺";
    return "🚕";
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString([], {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-rose-500" />

          <p className="mt-4 text-sm text-gray-500">
            Loading your rides...
          </p>
        </div>
      </main>
    );
  }

  return (
    <>
      <Navbar accountType="user" />

      <main className="min-h-screen bg-gray-50 px-4 py-8">
        <section className="mx-auto max-w-3xl">
          <button
            type="button"
            onClick={() => navigate("/users/profile")}
            className="mb-5 text-sm font-semibold text-gray-500 hover:text-rose-500"
          >
            ← Back to Profile
          </button>

          <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  My Rides
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  View your previous journeys
                </p>
              </div>

              <div className="hidden rounded-full bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-500 sm:block">
                {rides.length} rides
              </div>
            </div>

            {/* TABS */}
            <div className="mt-7 grid grid-cols-2 rounded-xl bg-gray-100 p-1">
              <button
                type="button"
                onClick={() => setActiveTab("completed")}
                className={`rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  activeTab === "completed"
                    ? "bg-white text-rose-500 shadow-sm"
                    : "text-gray-500"
                }`}
              >
                Completed
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("cancelled")}
                className={`rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  activeTab === "cancelled"
                    ? "bg-white text-rose-500 shadow-sm"
                    : "text-gray-500"
                }`}
              >
                Cancelled
              </button>
            </div>

            {/* ERROR */}
            {error && (
              <div className="mt-6 rounded-2xl bg-red-50 p-4 text-sm text-red-500">
                {error}
              </div>
            )}

            {/* EMPTY */}
            {!error && filteredRides.length === 0 && (
              <div className="py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-2xl">
                  🚕
                </div>

                <h2 className="mt-4 font-bold text-gray-900">
                  No {activeTab} rides
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Your {activeTab} rides will appear here.
                </p>
              </div>
            )}

            {/* RIDES */}
            <div className="mt-6 space-y-4">
              {filteredRides.map((ride) => (
                <button
                  key={ride._id}
                  type="button"
                  onClick={() =>
                    navigate(`/users/profile/rides/${ride._id}`, {
                      state: { ride },
                    })
                  }
                  className="w-full rounded-2xl border border-gray-100 p-5 text-left transition hover:border-rose-300 hover:bg-rose-50/40"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-gray-400">
                        {formatDate(ride.createdAt)}
                      </p>

                      <div className="mt-4 space-y-3">
                        <div className="flex items-center gap-3">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />

                          <p className="font-medium text-gray-900">
                            {ride.pickup}
                          </p>
                        </div>

                        <div className="ml-1 border-l border-dashed border-gray-300 pl-5">
                          <div className="flex items-center gap-3">
                            <span className="h-2.5 w-2.5 rounded-full border-2 border-rose-500 bg-white" />

                            <p className="font-medium text-gray-900">
                              {ride.destination}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">
                        ₹{ride.fare}
                      </p>

                      <p className="mt-2 text-xs font-medium text-gray-500">
                        {getVehicleIcon(ride.vehicleType)}{" "}
                        {getVehicleName(ride.vehicleType)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        ride.status === "completed"
                          ? "bg-green-50 text-green-600"
                          : "bg-red-50 text-red-500"
                      }`}
                    >
                      {ride.status === "completed"
                        ? "Completed"
                        : "Cancelled"}
                    </span>

                    <span className="text-sm font-semibold text-rose-500">
                      View details →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </section>
      </main>
    </>
  );
}

export default RideHistory;