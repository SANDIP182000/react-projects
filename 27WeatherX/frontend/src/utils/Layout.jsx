import { Outlet, NavLink } from "react-router-dom";

function Layout() {
  const navItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: "⌂",
    },
    {
      name: "Search",
      path: "/search",
      icon: "⌕",
    },
    {
      name: "Settings",
      path: "/setting",
      icon: "⚙",
    },
  ];

  return (
    <div className="min-h-screen bg-[#080f20] text-white">

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-50 hidden lg:flex h-screen w-64 flex-col border-r border-slate-800 bg-[#0b1427] px-5 py-7">

        {/* Logo */}
        <div className="flex items-center gap-3 px-3 mb-12">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-blue-500 to-cyan-400 text-2xl shadow-lg shadow-blue-500/20">
            🌤️
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-wide">
              SkyCast
            </h1>
            <p className="text-xs text-slate-500">
              Weather Forecast
            </p>
          </div>
        </div>

        {/* Navigation */}
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 px-3 mb-4">
          Menu
        </p>

        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `group flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200 ${
                  isActive
                    ? "bg-blue-500/15 text-blue-400 border border-blue-500/20"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white border border-transparent"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-medium text-sm">
                    {item.name}
                  </span>

                  {isActive && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-blue-400 shadow-lg shadow-blue-400/50" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Card */}
        <div className="mt-auto rounded-2xl border border-blue-500/10 bg-linear-to-br from-blue-500/10 to-cyan-500/5 p-5">
          <div className="text-3xl mb-3">🌍</div>
          <h3 className="font-semibold text-sm">
            Weather Anywhere
          </h3>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Explore weather conditions and forecasts around the world.
          </p>
        </div>

        <p className="text-center text-xs text-slate-600 mt-6">
          SkyCast © 2026
        </p>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-64">

        {/* Top Navbar - Mobile */}
        <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between border-b border-slate-800 bg-[#0b1427]/95 backdrop-blur-xl px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-cyan-400 text-xl">
              🌤️
            </div>

            <h1 className="text-lg font-bold">SkyCast</h1>
          </div>
        </header>

        <main>
          <Outlet />
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="lg:hidden fixed bottom-0 left-0 z-50 w-full border-t border-slate-800 bg-[#0b1427]/95 backdrop-blur-xl px-3 py-3">
          <div className="flex justify-around">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 px-5 py-1 rounded-xl transition ${
                    isActive
                      ? "text-blue-400"
                      : "text-slate-500 hover:text-white"
                  }`
                }
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="text-[11px] font-medium">
                  {item.name}
                </span>
              </NavLink>
            ))}
          </div>
        </nav>

      </div>
    </div>
  );
}

export default Layout;