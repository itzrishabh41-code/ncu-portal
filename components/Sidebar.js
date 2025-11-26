import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, createContext, useContext } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ViewState } from '../types';
import { cn } from '../lib/utils';
import { LayoutDashboard, CalendarCheck, BookOpen, Clock, GraduationCap, IndianRupee, FileText, User, MessageSquare, Menu, X, School, LogOut, Megaphone } from 'lucide-react';
const SidebarContext = createContext(undefined);
const useSidebar = () => {
    const context = useContext(SidebarContext);
    if (!context) {
        throw new Error("useSidebar must be used within a SidebarProvider");
    }
    return context;
};
const SidebarProvider = ({ children, open: openProp, setOpen: setOpenProp, animate = true, }) => {
    const [openState, setOpenState] = useState(false);
    const open = openProp !== undefined ? openProp : openState;
    const setOpen = setOpenProp !== undefined ? setOpenProp : setOpenState;
    return (_jsx(SidebarContext.Provider, { value: { open, setOpen, animate }, children: children }));
};
// -- Components --
const SidebarBody = (props) => {
    return (_jsxs(_Fragment, { children: [_jsx(DesktopSidebar, { ...props }), _jsx(MobileSidebar, { ...props })] }));
};
const DesktopSidebar = ({ className, children, ...props }) => {
    const { open, setOpen, animate } = useSidebar();
    return (_jsx(motion.div, { className: cn("h-full px-4 py-4 hidden md:flex md:flex-col bg-slate-900 text-white w-[300px] flex-shrink-0", className), animate: {
            width: animate ? (open ? "300px" : "80px") : "300px",
        }, onMouseEnter: () => setOpen(true), onMouseLeave: () => setOpen(false), ...props, children: children }));
};
const MobileSidebar = ({ className, children, ...props }) => {
    const { open, setOpen } = useSidebar();
    return (_jsx(_Fragment, { children: _jsxs("div", { className: cn("h-14 px-4 py-4 flex flex-row md:hidden items-center justify-between bg-slate-900 text-white w-full sticky top-0 z-50"), ...props, children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(School, { className: "w-6 h-6 text-amber-500" }), _jsx("span", { className: "font-bold", children: "NCU Portal" })] }), _jsx("div", { className: "flex justify-end z-20", children: _jsx(Menu, { className: "text-white cursor-pointer", onClick: () => setOpen(!open) }) }), _jsx(AnimatePresence, { children: open && (_jsxs(motion.div, { initial: { x: "-100%", opacity: 0 }, animate: { x: 0, opacity: 1 }, exit: { x: "-100%", opacity: 0 }, transition: {
                            duration: 0.3,
                            ease: "easeInOut",
                        }, className: cn("fixed h-full w-full inset-0 bg-slate-900 p-10 z-[100] flex flex-col justify-between", className), children: [_jsx("div", { className: "absolute right-6 top-6 z-50 text-white cursor-pointer", onClick: () => setOpen(!open), children: _jsx(X, { className: "w-8 h-8" }) }), _jsx("div", { className: "h-full overflow-y-auto", children: children })] })) })] }) }));
};
const SidebarLink = ({ link, className, }) => {
    const { open, animate, setOpen } = useSidebar();
    return (_jsxs("button", { onClick: () => {
            link.onClick();
            // Close on mobile when clicked
            if (window.innerWidth < 768) {
                setOpen(false);
            }
        }, className: cn("flex items-center justify-start gap-3 group/sidebar py-3 px-3 w-full rounded-lg transition-all duration-200", link.isActive
            ? "bg-amber-500 text-slate-900 font-semibold shadow-md"
            : "text-slate-300 hover:bg-slate-800 hover:text-white", className), children: [_jsx("div", { className: cn("flex-shrink-0", link.isActive ? "text-slate-900" : "text-slate-400 group-hover/sidebar:text-white"), children: link.icon }), _jsx(motion.span, { animate: {
                    display: animate ? (open ? "inline-block" : "none") : "inline-block",
                    opacity: animate ? (open ? 1 : 0) : 1,
                }, className: "text-sm whitespace-pre inline-block text-left", children: link.label })] }));
};
export function Sidebar({ currentView, onChangeView, student, onLogout }) {
    const [open, setOpen] = useState(false);
    const menuItems = [
        { id: ViewState.ANNOUNCEMENTS, label: 'Notices & Updates', icon: Megaphone },
        { id: ViewState.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
        { id: ViewState.ATTENDANCE, label: 'Attendance', icon: CalendarCheck },
        { id: ViewState.TIMETABLE, label: 'Timetable', icon: Clock },
        { id: ViewState.COURSES, label: 'Courses & Syllabus', icon: BookOpen },
        { id: ViewState.ASSIGNMENTS, label: 'Assignments & Quiz', icon: FileText },
        { id: ViewState.EXAMS, label: 'Exams & Results', icon: GraduationCap },
        { id: ViewState.FEES, label: 'Fee Portal', icon: IndianRupee },
        { id: ViewState.PROFILE, label: 'My Profile', icon: User },
        { id: ViewState.AI_HELP, label: 'NCU Assistant', icon: MessageSquare },
    ];
    return (_jsx(SidebarProvider, { open: open, setOpen: setOpen, children: _jsxs(SidebarBody, { className: "justify-between gap-10 border-r border-slate-800", children: [_jsxs("div", { className: "flex flex-col flex-1 overflow-y-auto overflow-x-hidden", children: [_jsxs("div", { className: "flex items-center gap-3 px-2 py-1 mb-6", children: [_jsx("div", { className: "w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center flex-shrink-0", children: _jsx(School, { className: "w-5 h-5 text-slate-900" }) }), _jsxs(motion.div, { animate: {
                                        display: open ? "block" : "none",
                                        opacity: open ? 1 : 0,
                                    }, className: "overflow-hidden whitespace-nowrap", children: [_jsx("h1", { className: "font-bold text-white text-lg leading-none", children: "NCU Portal" }), _jsx("p", { className: "text-[10px] text-slate-400 uppercase tracking-wider mt-0.5", children: "NorthCap University" })] })] }), _jsx("div", { className: "flex flex-col gap-1", children: menuItems.map((item) => (_jsx(SidebarLink, { link: {
                                    label: item.label,
                                    icon: _jsx(item.icon, { className: "w-5 h-5" }),
                                    onClick: () => onChangeView(item.id),
                                    isActive: currentView === item.id
                                } }, item.id))) })] }), _jsxs("div", { className: "border-t border-slate-800 pt-4 mt-2 flex flex-col gap-2", children: [_jsx(SidebarLink, { link: {
                                label: "Sign Out",
                                icon: _jsx(LogOut, { className: "w-5 h-5" }),
                                onClick: onLogout,
                                isActive: false
                            }, className: "text-red-400 hover:bg-red-500/10 hover:text-red-400" }), _jsxs("div", { className: "flex items-center gap-3 px-1 pt-2", children: [_jsx("img", { src: student.avatar, alt: "User", className: "w-8 h-8 rounded-full bg-slate-700 object-cover flex-shrink-0" }), _jsxs(motion.div, { animate: {
                                        display: open ? "block" : "none",
                                        opacity: open ? 1 : 0,
                                    }, className: "overflow-hidden whitespace-nowrap", children: [_jsx("p", { className: "text-sm font-medium text-white", children: student.name }), _jsx("p", { className: "text-xs text-slate-500", children: student.id })] })] })] })] }) }));
}
export default Sidebar;
