import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ChevronDown,
  CalendarDays,
  Camera,
} from "lucide-react";

import apiRequest from "../../services/api";

function EditProfile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    gender: "",
    dateOfBirth: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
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

        setFormData({
          name: data.user?.name || "",
          phone: data.user?.phone || "",
          gender: data.user?.gender || "",
          dateOfBirth: data.user?.dateOfBirth || "",
        });
      } catch (error) {
        console.error("Profile error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Connect your update API here.
    console.log("Updated profile:", formData);
  };

  if (loading) {
    return (
      <main className="flex h-screen w-full items-center justify-center bg-white">
        <div className="h-[8vw] w-[8vw] max-h-10 max-w-10 animate-spin rounded-full border-[3px] border-gray-200 border-t-rose-500" />
      </main>
    );
  }

  if (!user) {
    return null;
  }

  const firstLetter = user.name?.charAt(0).toUpperCase() || "U";

  return (
    <main className="h-screen w-full overflow-hidden bg-white">

      <div className="mx-auto flex h-full w-full max-w-[500px] flex-col px-[6%]">

        {/* HEADER */}
        <header className="relative flex h-[9%] shrink-0 items-center justify-center">

          <button
            type="button"
            onClick={() => navigate("/users/profile")}
            aria-label="Go back"
            className="absolute left-0 flex items-center justify-center text-gray-700 transition hover:text-rose-500"
          >
            <ArrowLeft
              size={22}
              strokeWidth={2}
            />
          </button>

          <h1 className="text-[clamp(17px,5vw,22px)] font-bold text-gray-900">
            Edit Profile
          </h1>

        </header>

        {/* PROFILE PHOTO */}
        <section className="flex h-[23%] shrink-0 flex-col items-center justify-center">

          <div className="relative">

            <div className="flex h-[clamp(70px,20vw,100px)] w-[clamp(70px,20vw,100px)] items-center justify-center overflow-hidden rounded-full bg-gray-200 text-[clamp(26px,8vw,40px)] font-semibold text-gray-700">

              {user.profileImage ? (
                <img
                  src={user.profileImage}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                firstLetter
              )}

            </div>

            {/* Camera */}
            <button
              type="button"
              aria-label="Change profile photo"
              className="absolute bottom-0 right-0 flex h-[clamp(25px,7vw,32px)] w-[clamp(25px,7vw,32px)] items-center justify-center rounded-full bg-rose-500 text-white shadow-md transition hover:bg-rose-600"
            >
              <Camera
                size={14}
                strokeWidth={2}
              />
            </button>

          </div>

          <button
            type="button"
            className="mt-[3%] text-[clamp(11px,3vw,14px)] font-semibold text-rose-500 transition hover:text-rose-600"
          >
            Change Photo
          </button>

        </section>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col"
        >

          <div className="flex-1 space-y-[2.3%]">

            {/* FULL NAME */}
            <div>
              <label className="mb-[1.5%] block text-[clamp(10px,2.7vw,13px)] font-medium text-gray-600">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full rounded-[12px] border border-gray-200 bg-white px-[4%] py-[3.2%] text-[clamp(11px,3.2vw,14px)] text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-rose-400 focus:ring-1 focus:ring-rose-100"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="mb-[1.5%] block text-[clamp(10px,2.7vw,13px)] font-medium text-gray-600">
                Email
              </label>

              <input
                type="email"
                value={user.email || ""}
                disabled
                className="w-full cursor-not-allowed rounded-[12px] border border-gray-200 bg-gray-50 px-[4%] py-[3.2%] text-[clamp(11px,3.2vw,14px)] text-gray-500 outline-none"
              />
            </div>

            {/* PHONE */}
            <div>
              <label className="mb-[1.5%] block text-[clamp(10px,2.7vw,13px)] font-medium text-gray-600">
                Phone
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full rounded-[12px] border border-gray-200 bg-white px-[4%] py-[3.2%] text-[clamp(11px,3.2vw,14px)] text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-rose-400 focus:ring-1 focus:ring-rose-100"
              />
            </div>

            {/* GENDER */}
            <div>
              <label className="mb-[1.5%] block text-[clamp(10px,2.7vw,13px)] font-medium text-gray-600">
                Gender
              </label>

              <div className="relative">

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full appearance-none rounded-[12px] border border-gray-200 bg-white px-[4%] py-[3.2%] pr-[12%] text-[clamp(11px,3.2vw,14px)] text-gray-800 outline-none transition focus:border-rose-400 focus:ring-1 focus:ring-rose-100"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>

                <ChevronDown
                  size={18}
                  strokeWidth={1.8}
                  className="pointer-events-none absolute right-[4%] top-1/2 -translate-y-1/2 text-gray-500"
                />

              </div>
            </div>

            {/* DATE OF BIRTH */}
            <div>
              <label className="mb-[1.5%] block text-[clamp(10px,2.7vw,13px)] font-medium text-gray-600">
                Date of Birth
              </label>

              <div className="relative">

                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  className="w-full appearance-none rounded-[12px] border border-gray-200 bg-white px-[4%] py-[3.2%] pr-[12%] text-[clamp(11px,3.2vw,14px)] text-gray-800 outline-none transition focus:border-rose-400 focus:ring-1 focus:ring-rose-100"
                />

                <CalendarDays
                  size={17}
                  strokeWidth={1.8}
                  className="pointer-events-none absolute right-[4%] top-1/2 -translate-y-1/2 text-gray-400"
                />

              </div>
            </div>

          </div>

          {/* SAVE */}
          <div className="shrink-0 pb-[5%] pt-[3%]">

            <button
              type="submit"
              className="w-full rounded-[12px] bg-rose-500 py-[3.8%] text-[clamp(12px,3.5vw,15px)] font-bold text-white shadow-sm transition hover:bg-rose-600 active:scale-[0.99]"
            >
              Save Changes
            </button>

          </div>

        </form>
      </div>
    </main>
  );
}

export default EditProfile;