import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ComingSoon() {
  const navigate = useNavigate();
  const { search } = useLocation();

  const service =
    new URLSearchParams(search).get("service")?.trim() || "This Service";

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#FEFAFB] px-6 py-8 font-sans">
      
      {/* =========================
          BACKGROUND ORNAMENTS
      ========================== */}
      {/* Top Left Circles */}
      <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full border-[1.5px] border-rose-200/60" />
      <div className="pointer-events-none absolute -left-8 -top-8 h-40 w-40 rounded-full border-[1.5px] border-rose-200/60" />
      <div className="pointer-events-none absolute left-20 top-24 h-12 w-12 rounded-full border-[1.5px] border-rose-200/60" />
      
      {/* Bottom Right Circles */}
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full border-[1.5px] border-rose-200/60" />
      <div className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 rounded-full border-[1.5px] border-rose-200/60" />
      
      {/* Crosshairs/Lines Top Left */}
      <div className="pointer-events-none absolute left-12 top-48 h-[1.5px] w-12 -rotate-45 bg-rose-200/60" />
      <div className="pointer-events-none absolute left-6 top-52 h-[1.5px] w-16 -rotate-45 bg-rose-200/60" />

      {/* =========================
          MAIN CONTENT CONTAINER
      ========================== */}
      <div className="relative z-10 flex w-full max-w-[360px] flex-col items-center">
        
        {/* =========================
            CUSTOM ILLUSTRATION
        ========================== */}
        <div className="relative mb-6 flex h-48 w-full items-center justify-center">
          
          {/* Main Pink Background Circle */}
          <div className="absolute h-[140px] w-[140px] rounded-full bg-rose-100/50" />

          {/* Floating Decorative Dots */}
          <div className="absolute left-12 top-8 h-2 w-2 rounded-full bg-rose-300" />
          <div className="absolute right-16 top-6 h-1.5 w-1.5 rounded-full bg-rose-400" />
          <div className="absolute right-12 top-24 h-2.5 w-2.5 rounded-full bg-rose-200" />
          <div className="absolute bottom-6 left-16 h-1.5 w-1.5 rounded-full bg-rose-300" />
          <div className="absolute bottom-12 right-20 h-1 w-1 rounded-full bg-rose-400" />
          
          <div className="relative flex h-full w-full items-center justify-center">
            
            {/* Gear Icon (Back Right) */}
            <div className="absolute right-10 top-6 text-rose-500">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-16 w-16 opacity-90">
                <path fillRule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.49 7.49 0 00-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 00-2.282.819l-.922 1.597a1.875 1.875 0 00.432 2.385l.84.692c.11.09.186.223.2.365a7.525 7.525 0 000 1.268c-.014.142-.089.275-.2.365l-.84.692a1.875 1.875 0 00-.432 2.385l.922 1.597a1.875 1.875 0 002.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 002.28-.819l.923-1.597a1.875 1.875 0 00-.432-2.385l-.84-.692c-.11-.09-.186-.223-.2-.365a7.48 7.48 0 000-1.268c.014-.142.089-.275.2-.365l.84-.692a1.875 1.875 0 00.432-2.385l-.922-1.597a1.875 1.875 0 00-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 00-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 00-1.85-1.567h-1.843zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" clipRule="evenodd" />
              </svg>
            </div>

            {/* Stands & Base */}
            {/* Left Leg */}
            <div className="absolute bottom-8 left-[24%] z-0 h-16 w-3 rounded-full bg-slate-600" />
            <div className="absolute bottom-7 left-[18%] z-0 h-3 w-12 rounded-full bg-slate-700" />
            
            {/* Right Leg */}
            <div className="absolute bottom-8 right-[32%] z-0 h-16 w-3 rounded-full bg-slate-600" />
            <div className="absolute bottom-7 right-[26%] z-0 h-3 w-12 rounded-full bg-slate-700" />

            {/* Main Construction Barrier */}
            <div className="absolute top-[48%] z-10 h-12 w-48 -translate-y-1/2 overflow-hidden rounded-md bg-rose-500 shadow-sm">
              {/* White diagonal stripes */}
              <div className="absolute -left-6 -top-4 h-24 w-10 rotate-[35deg] bg-white" />
              <div className="absolute left-10 -top-4 h-24 w-10 rotate-[35deg] bg-white" />
              <div className="absolute left-26 -top-4 h-24 w-10 rotate-[35deg] bg-white" />
              <div className="absolute left-[165px] -top-4 h-24 w-10 rotate-[35deg] bg-white" />
            </div>

            {/* Top Bar of Barrier */}
            <div className="absolute top-[36%] z-20 h-2.5 w-52 rounded-full bg-rose-600" />

            {/* Construction Cone */}
            <div className="absolute bottom-8 right-6 z-20 flex h-14 w-12 flex-col items-center">
              <div className="h-0 w-0 border-b-[44px] border-l-[14px] border-r-[14px] border-b-rose-500 border-l-transparent border-r-transparent" />
              {/* Cone White Stripes */}
              <div className="absolute bottom-3 h-2.5 w-8 bg-white" />
              <div className="absolute bottom-7 h-1.5 w-5 bg-white" />
              {/* Cone Base */}
              <div className="absolute bottom-0 h-2 w-14 rounded-full bg-rose-600" />
            </div>

            {/* Small base dots (screws/rivets) */}
            <div className="absolute bottom-4 left-24 h-1.5 w-1.5 rounded-full bg-slate-600" />
            <div className="absolute bottom-6 left-12 h-1 w-1 rounded-full bg-slate-600" />

          </div>
        </div>

        {/* =========================
            BRAND & TYPOGRAPHY
        ========================== */}
        <div className="mb-2 flex w-full justify-center">
          <p className="text-[17px] font-bold tracking-wide">
            <span className="text-rose-500">Nova</span>
            <span className="text-gray-800">Ride</span>
          </p>
        </div>

        <div className="mb-6 flex w-full flex-col items-center text-center">
          <h1 className="mb-2.5 text-[28px] font-extrabold tracking-tight text-gray-900">
            Coming Soon
          </h1>
          <p className="text-[13px] font-medium leading-relaxed text-gray-500">
            We're building this feature to make
            <br />
            your experience better.
          </p>
        </div>

        {/* =========================
            INFO CARD
        ========================== */}
        <div className="mb-8 flex w-full items-center gap-4 rounded-[20px] bg-rose-50 p-4">
          
          {/* Clock Icon in White Circle */}
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2} 
              stroke="currentColor" 
              className="h-6 w-6 text-rose-500"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>

          <div className="flex flex-col">
            <p className="text-[13px] font-bold text-gray-800">
              Stay tuned!
            </p>
            <p className="mt-0.5 text-[11px] font-medium leading-relaxed text-gray-500">
              This service will be available
              <br />
              in a future update.
            </p>
          </div>
        </div>

        {/* =========================
            ACTIONS (BUTTONS)
        ========================== */}
        <div className="flex w-full flex-col gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-full rounded bg-rose-500 py-3.5 text-[14px] font-semibold text-white shadow-sm transition hover:bg-rose-600 active:scale-[0.98]"
          >
            Go Back
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full rounded border border-rose-500 bg-white py-3.5 text-[14px] font-semibold text-rose-500 transition hover:bg-rose-50 active:scale-[0.98]"
          >
            Go to Home
          </button>
        </div>

      </div>
    </main>
  );
}

export default ComingSoon;