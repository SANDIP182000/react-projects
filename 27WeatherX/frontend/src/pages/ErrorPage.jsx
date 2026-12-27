import React from "react";
import { Link } from "react-router-dom";
import { CloudOff, Home, ArrowLeft } from "lucide-react";

function ErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-950 via-slate-900 to-blue-950 px-4">
      <div className="max-w-lg w-full text-center">

        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center shadow-2xl shadow-blue-500/10">
            <CloudOff size={48} className="text-blue-400" />
          </div>
        </div>

        {/* Error Code */}
        <h1 className="text-8xl font-extrabold tracking-tight text-white">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-white mt-4">
          Oops! Page not found
        </h2>

        <p className="text-slate-400 mt-3 leading-relaxed">
          Looks like this page has drifted away like a cloud.
          The page you're looking for doesn't exist or may have been moved.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <Link
            to="/"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-400 text-white font-medium transition-all duration-200 shadow-lg shadow-blue-500/20"
          >
            <Home size={18} />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-slate-300 hover:bg-white/5 transition-all duration-200"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        <p className="text-xs text-slate-600 mt-12">
          ATMOS WEATHER DASHBOARD
        </p>
      </div>
    </div>
  );
}

export default React.memo(ErrorPage);