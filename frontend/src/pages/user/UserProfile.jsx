import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  CarFront,
  CreditCard,
  MapPin,
  ShieldCheck,
  Bell,
  CircleHelp,
  Settings,
  LogOut,
  Plus,
  WalletCards,
  UserPen,
} from "lucide-react";

import Navbar from "../../components/Navbar";
import apiRequest from "../../services/api";
// import {getRideHistory} from "../../services/userRide";

function UserProfile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [logoutLoading, setLogoutLoading] = useState(false);

  // Wallet
  const [wallet, setWallet] = useState(() => {
    const savedWallet = localStorage.getItem("novaride_wallet");

    return savedWallet ? Number(savedWallet) : 180.5;
  });

  const [showWalletModal, setShowWalletModal] = useState(false);
  const [walletAmount, setWalletAmount] = useState("");
  const [walletError, setWalletError] = useState("");

  // =========================
  // FETCH USER
  // =========================

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setError("");

        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login", { replace: true });
          return;
        }

        const data = await apiRequest("/users/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(data.user);
      } catch (errorData) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setError(
          errorData.message ||
            "Your session has expired. Please log in again."
        );
      }
    };

    fetchProfile();
  }, [navigate]);

  // =========================
  // SAVE WALLET LOCALLY
  // =========================

  useEffect(() => {
    localStorage.setItem(
      "novaride_wallet",
      wallet.toFixed(2)
    );
  }, [wallet]);

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = async () => {
    try {
      setLogoutLoading(true);

      const token = localStorage.getItem("token");

      if (token) {
        await apiRequest("/users/logout", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch (errorData) {
      console.error("Logout error:", errorData);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      navigate("/login", { replace: true });
    }
  };

  // =========================
  // WALLET
  // =========================

  const openWalletModal = () => {
    setWalletAmount("");
    setWalletError("");
    setShowWalletModal(true);
  };

  const closeWalletModal = () => {
    setWalletAmount("");
    setWalletError("");
    setShowWalletModal(false);
  };

  const selectWalletAmount = (amount) => {
    setWalletAmount(String(amount));
    setWalletError("");
  };

  const handleAddMoney = () => {
    const amount = Number(walletAmount);

    if (!walletAmount || Number.isNaN(amount)) {
      setWalletError("Please enter a valid amount.");
      return;
    }

    if (amount <= 0) {
      setWalletError("Amount must be greater than ₹0.");
      return;
    }

    if (amount > 50000) {
      setWalletError("Maximum amount is ₹50,000.");
      return;
    }

    setWallet((previousWallet) =>
      Number((previousWallet + amount).toFixed(2))
    );

    closeWalletModal();
  };

  // =========================
  // LOADING
  // =========================

  if (!user && !error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-gray-200 border-t-rose-500" />

          <p className="mt-4 text-sm text-gray-500">
            Loading your profile...
          </p>
        </div>
      </main>
    );
  }

  // =========================
  // ERROR
  // =========================

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
        <section className="w-full max-w-md rounded-3xl bg-white p-7 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-50">
            <CircleHelp className="h-7 w-7 text-rose-500" />
          </div>

          <h1 className="mt-4 text-xl font-bold text-gray-900">
            Unable to load profile
          </h1>

          <p className="mt-2 text-sm text-red-500">
            {error}
          </p>

          <button
            type="button"
            onClick={() =>
              navigate("/login", { replace: true })
            }
            className="mt-6 w-full rounded-xl bg-rose-500 py-3 text-sm font-semibold text-white transition hover:bg-rose-600"
          >
            Go to Login
          </button>
        </section>
      </main>
    );
  }

  const firstLetter =
    user.name?.charAt(0).toUpperCase() || "U";

  // =========================
  // PROFILE
  // =========================

  return (
    <>
      <Navbar accountType="user" />

      <main className="min-h-screen bg-gray-100 px-4 py-8">
        <section className="mx-auto w-full max-w-[500px]">

          {/* ========================= */}
          {/* PROFILE CONTAINER */}
          {/* ========================= */}

          <div className="rounded-[28px] bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.05)] sm:p-6">

            {/* ========================= */}
            {/* USER HEADER */}
            {/* ========================= */}

            <div className="flex items-center gap-4">

              {/* AVATAR */}

              <div className="flex h-[66px] w-[66px] shrink-0 items-center justify-center rounded-full bg-gray-100 text-2xl font-bold text-gray-800">
                {firstLetter}
              </div>

              {/* USER DETAILS */}

              <div className="min-w-0 flex-1">

                <h1 className="truncate text-[18px] font-bold text-gray-900">
                  {user.name}
                </h1>

                <p className="mt-1 text-[12px] text-gray-600">
                  {user.phone || "Phone not provided"}
                </p>

                <p className="mt-1 truncate text-[11px] text-gray-500">
                  {user.email}
                </p>

              </div>
            </div>

            {/* ========================= */}
            {/* WALLET */}
            {/* ========================= */}

            <div className="mt-5">

              <div className="flex items-center justify-between rounded-2xl border border-gray-200 px-4 py-3.5">

                <div className="flex items-center gap-3">

                  <WalletCards
                    className="h-[18px] w-[18px] text-rose-500"
                    strokeWidth={2}
                  />

                  <span className="text-[13px] font-semibold text-gray-900">
                    Wallet
                  </span>

                </div>

                <div className="flex items-center gap-3">

                  <span className="text-[13px] font-bold text-gray-900">
                    ₹{wallet.toFixed(2)}
                  </span>

                  <button
                    type="button"
                    onClick={openWalletModal}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-700 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-500"
                  >
                    <Plus
                      className="h-4 w-4"
                      strokeWidth={2}
                    />
                  </button>

                </div>
              </div>
            </div>

            {/* ========================= */}
            {/* MENU */}
            {/* ========================= */}

            <div className="mt-3">

              {/* EDIT PROFILE */}

              <ProfileMenuItem
                icon={UserPen }
                label="Edit Profile"
                onClick={() =>
                  navigate("/users/profile/edit")
                }
              />
              {/* MY RIDES */}

              <ProfileMenuItem
                icon={CarFront}
                label="My Rides"
                onClick={() =>
                  navigate("/users/profile/rides")
                }
              />

              {/* PAYMENT */}

              <ProfileMenuItem
                icon={CreditCard}
                label="Payment Methods"
                onClick={() =>
                  navigate("/users/profile/payment")
                }
              />

              {/* SAFETY */}

              <ProfileMenuItem
                icon={ShieldCheck}
                label="Safety Center"
                onClick={() =>
                  navigate(
                    "/coming-soon?service=Safety%20Center"
                  )
                }
              />

              {/* NOTIFICATIONS */}

              <ProfileMenuItem
                icon={Bell}
                label="Notifications"
                onClick={() =>
                  navigate(
                    "/coming-soon?service=Notifications"
                  )
                }
              />

              {/* HELP */}

              <ProfileMenuItem
                icon={CircleHelp}
                label="Help & Support"
                onClick={() =>
                  navigate(
                    "/coming-soon?service=Help%20%26%20Support"
                  )
                }
              />

              {/* SETTINGS */}

              <ProfileMenuItem
                icon={Settings}
                label="Settings"
                onClick={() =>
                  navigate(
                    "/coming-soon?service=Settings"
                  )
                }
              />

            </div>

            {/* ========================= */}
            {/* LOGOUT */}
            {/* ========================= */}

            <div className="mt-4 border-t border-gray-100 pt-4">

              <button
                type="button"
                onClick={handleLogout}
                disabled={logoutLoading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-gray-200 py-3.5 text-[13px] font-semibold text-rose-500 transition hover:border-rose-200 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
              >

                <LogOut
                  className="h-[18px] w-[18px]"
                  strokeWidth={2}
                />

                {logoutLoading
                  ? "Logging out..."
                  : "Logout"}

              </button>

            </div>

          </div>

          {/* FOOTER */}

          <p className="mt-5 text-center text-[10px] text-gray-400">
            NovaRide · More Smarter, Live Better
          </p>

        </section>
      </main>

      {/* ========================= */}
      {/* WALLET MODAL */}
      {/* ========================= */}

      {showWalletModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 px-4 sm:items-center">

          <div className="w-full max-w-md rounded-t-[28px] bg-white p-6 shadow-2xl sm:rounded-[28px]">

            {/* HEADER */}

            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-rose-500">
                  NovaRide Wallet
                </p>

                <h2 className="mt-1 text-xl font-bold text-gray-900">
                  Add Money
                </h2>
              </div>

              <button
                type="button"
                onClick={closeWalletModal}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-lg text-gray-500"
              >
                ×
              </button>

            </div>

            {/* BALANCE */}

            <div className="mt-5 rounded-2xl bg-rose-500 p-5 text-white">

              <p className="text-xs text-rose-100">
                Current Balance
              </p>

              <p className="mt-1 text-3xl font-bold">
                ₹{wallet.toFixed(2)}
              </p>

            </div>

            {/* QUICK AMOUNTS */}

            <div className="mt-6">

              <p className="text-sm font-semibold text-gray-700">
                Select amount
              </p>

              <div className="mt-3 grid grid-cols-4 gap-2">

                {[100, 200, 500, 1000].map(
                  (amount) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() =>
                        selectWalletAmount(amount)
                      }
                      className={`rounded-xl border py-3 text-sm font-semibold transition ${
                        walletAmount === String(amount)
                          ? "border-rose-500 bg-rose-50 text-rose-500"
                          : "border-gray-200 text-gray-700 hover:border-rose-300 hover:bg-rose-50"
                      }`}
                    >
                      ₹{amount}
                    </button>
                  )
                )}

              </div>
            </div>

            {/* CUSTOM AMOUNT */}

            <div className="mt-5">

              <label className="text-sm font-semibold text-gray-700">
                Enter amount
              </label>

              <div className="mt-2 flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-rose-400">

                <span className="font-semibold text-gray-500">
                  ₹
                </span>

                <input
                  type="number"
                  min="1"
                  max="50000"
                  value={walletAmount}
                  onChange={(event) => {
                    setWalletAmount(event.target.value);
                    setWalletError("");
                  }}
                  placeholder="Enter amount"
                  className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                />

              </div>

              {walletError && (
                <p className="mt-2 text-xs font-medium text-red-500">
                  {walletError}
                </p>
              )}

            </div>

            {/* ADD */}

            <button
              type="button"
              onClick={handleAddMoney}
              className="mt-6 w-full rounded-xl bg-rose-500 py-4 text-sm font-bold text-white transition hover:bg-rose-600"
            >
              Add Money
            </button>

            <p className="mt-3 text-center text-[10px] text-gray-400">
              Wallet is currently stored locally.
            </p>

          </div>
        </div>
      )}
    </>
  );
}

/* ================================= */
/* REUSABLE PROFILE MENU ITEM */
/* ================================= */

function ProfileMenuItem({
  icon: Icon,
  label,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full items-center gap-4 rounded-xl px-2 py-3 transition hover:bg-rose-50"
    >

      <span className="flex w-6 items-center justify-center">
        <Icon
          className="h-[18px] w-[18px] text-rose-500"
          strokeWidth={2}
        />
      </span>

      <span className="flex-1 text-left text-[13px] font-medium text-gray-800">
        {label}
      </span>

      <span className="text-[20px] leading-none text-gray-400 transition group-hover:translate-x-0.5">
        ›
      </span>

    </button>
  );
}

export default UserProfile;