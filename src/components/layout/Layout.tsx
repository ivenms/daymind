import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Calendar, CheckSquare, Clock } from 'lucide-react';
import clsx from 'clsx';

function SidebarItem({ to, icon: Icon, label }: { to: string; icon: any; label: string }) {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                clsx(
                    'flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors rounded-lg',
                    isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )
            }
        >
            <Icon size={20} />
            <span>{label}</span>
        </NavLink>
    );
}

export function Layout() {
    return (
        <div className="flex h-screen bg-gray-50">
            <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-6 border-b border-gray-100">
                    <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <LayoutDashboard className="text-blue-600" />
                        Daymind
                    </h1>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" />
                    <SidebarItem to="/calendar" icon={Calendar} label="Calendar" />
                    <SidebarItem to="/tasks" icon={CheckSquare} label="Tasks" />
                    <SidebarItem to="/pomodoro" icon={Clock} label="Focus" />
                </nav>
            </aside>

            <main className="flex-1 overflow-auto">
                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
