import { NavLink } from "react-router-dom";

const SidebarLink = ({ to, label, children, end = false }) => {
    return (
        <NavLink
            to={to}
            end={end}
            className={({ isActive }) =>
                `group flex items-center gap-3 px-3 py-2 rounded-lg transition-all
        ${isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"}`
            }
        >
            {children}
            <span className="text-md font-regular">{label}</span>
        </NavLink>
    );
};

export default SidebarLink;
