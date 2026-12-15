import { NavLink, Outlet } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UserPlus,
  Settings,
  Bell,
  Search,
  Menu,
} from "lucide-react";

const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "All Students",
    path: "/students",
    icon: Users,
  },
  {
    name: "Register Student",
    path: "/register",
    icon: UserPlus,
  },
];

function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      {/* Sidebar */}
      <aside className="flex w-full flex-col bg-slate-950 text-white md:fixed md:inset-y-0 md:w-64">
        <div className="flex items-center gap-3 border-b border-slate-800 px-6 py-6">
          <div className="rounded-xl bg-blue-600 p-2">
            <GraduationCap size={25} />
          </div>

          <div>
            <h1 className="text-lg font-bold">EduManage</h1>
            <p className="text-xs text-slate-400">Student Management</p>
          </div>
        </div>

        <div className="px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Main Menu
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto hidden border-t border-slate-800 p-4 md:block">
          <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 hover:bg-slate-800 hover:text-white">
            <Settings size={19} />
            Settings
          </button>

          <div className="mt-5 flex items-center gap-3 rounded-xl bg-slate-900 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold">
              A
            </div>

            <div>
              <p className="text-sm font-semibold">Admin User</p>
              <p className="text-xs text-slate-400">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 md:ml-64">
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button className="text-slate-600 md:hidden">
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Student Portal
              </h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                Manage your student registrations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 sm:flex">
              <Search size={17} className="text-slate-400" />
              <span className="text-sm text-slate-400">
                Student Management
              </span>
            </div>

            <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100">
              <Bell size={21} />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
              A
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AppLayout;