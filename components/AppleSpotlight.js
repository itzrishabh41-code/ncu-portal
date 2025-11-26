import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Calendar, ChevronRight, Files, LayoutGrid, Search, StickyNote, BookOpen, GraduationCap, FileText, User, MessageSquare } from 'lucide-react';
import { useEffect, useRef, useState, useMemo } from 'react';
import { ViewState } from '../types';
import { COURSES, ASSIGNMENTS, EXAM_RESULTS } from '../constants';
const SVGFilter = () => {
    return (_jsx("svg", { width: "0", height: "0", className: "absolute", children: _jsxs("filter", { id: "blob", children: [_jsx("feGaussianBlur", { stdDeviation: "10", in: "SourceGraphic" }), _jsx("feColorMatrix", { values: "\n      1 0 0 0 0\n      0 1 0 0 0\n      0 0 1 0 0\n      0 0 0 18 -9\n    ", result: "blob" }), _jsx("feBlend", { in: "SourceGraphic", in2: "blob" })] }) }));
};
const ShortcutButton = ({ icon, label, onClick }) => {
    return (_jsx("div", { onClick: onClick, className: "rounded-full cursor-pointer hover:shadow-lg opacity-40 hover:opacity-100 transition-[opacity,shadow] duration-200 bg-white p-4", title: label, children: _jsx("div", { className: "size-8 aspect-square flex items-center justify-center text-slate-800", children: icon }) }));
};
const SpotlightPlaceholder = ({ text, className }) => {
    return (_jsx(motion.div, { layout: true, className: cn('absolute text-slate-400 flex items-center pointer-events-none z-10', className), children: _jsx(AnimatePresence, { mode: "popLayout", children: _jsx(motion.p, { layoutId: `placeholder-${text}`, initial: { opacity: 0, y: 10, filter: 'blur(5px)' }, animate: { opacity: 1, y: 0, filter: 'blur(0px)' }, exit: { opacity: 0, y: -10, filter: 'blur(5px)' }, transition: { duration: 0.2, ease: 'easeOut' }, children: text }, `placeholder-${text}`) }) }));
};
const SpotlightInput = ({ placeholder, hidePlaceholder, value, onChange, placeholderClassName }) => {
    const inputRef = useRef(null);
    useEffect(() => {
        inputRef.current?.focus();
    }, []);
    return (_jsxs("div", { className: "flex items-center w-full justify-start gap-4 px-6 h-20", children: [_jsx(motion.div, { layoutId: "search-icon", children: _jsx(Search, { className: "text-slate-500 w-6 h-6" }) }), _jsxs("div", { className: "flex-1 relative text-2xl", children: [!hidePlaceholder && (_jsx(SpotlightPlaceholder, { text: placeholder, className: placeholderClassName })), _jsx(motion.input, { ref: inputRef, layout: "position", type: "text", value: value, onChange: (e) => onChange(e.target.value), className: "w-full bg-transparent outline-none border-none ring-0 text-slate-800 placeholder-transparent" })] })] }));
};
const SearchResultCard = ({ icon, label, description, isLast, onClick }) => {
    return (_jsx("div", { onClick: onClick, className: "overflow-hidden w-full group/card cursor-pointer", children: _jsxs("div", { className: cn('flex items-center text-slate-800 justify-start hover:bg-white gap-4 py-3 px-4 rounded-xl hover:shadow-sm w-full transition-colors', isLast && 'rounded-b-3xl'), children: [_jsx("div", { className: "size-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600 group-hover/card:bg-slate-50 group-hover/card:text-amber-600 transition-colors", children: icon }), _jsxs("div", { className: "flex flex-col", children: [_jsx("p", { className: "font-semibold text-lg", children: label }), _jsx("p", { className: "text-sm text-slate-500", children: description })] }), _jsx("div", { className: "flex-1 flex items-center justify-end opacity-0 group-hover/card:opacity-100 transition-opacity duration-200 text-amber-500", children: _jsx(ChevronRight, { className: "size-5" }) })] }) }));
};
const SearchResultsContainer = ({ searchResults, onHover, onSelect }) => {
    return (_jsx(motion.div, { layout: true, onMouseLeave: () => onHover(null), className: "px-2 border-t border-slate-100 flex flex-col bg-slate-50/50 max-h-[400px] overflow-y-auto w-full py-2 custom-scrollbar", children: searchResults.length > 0 ? (searchResults.map((result, index) => (_jsx(motion.div, { onMouseEnter: () => onHover(index), initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: {
                delay: index * 0.05,
                duration: 0.2,
                ease: 'easeOut'
            }, children: _jsx(SearchResultCard, { ...result, isLast: index === searchResults.length - 1, onClick: () => onSelect(result.view) }) }, `search-result-${index}`)))) : (_jsx("div", { className: "p-8 text-center text-slate-400", children: "No results found" })) }));
};
export const AppleSpotlight = ({ isOpen, onClose, onChangeView }) => {
    const [hovered, setHovered] = useState(false);
    const [hoveredSearchResult, setHoveredSearchResult] = useState(null);
    const [hoveredShortcut, setHoveredShortcut] = useState(null);
    const [searchValue, setSearchValue] = useState('');
    // Reset search when opened
    useEffect(() => {
        if (isOpen)
            setSearchValue('');
    }, [isOpen]);
    // Handle escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);
    const shortcuts = [
        { label: 'Dashboard', icon: _jsx(LayoutGrid, {}), view: ViewState.DASHBOARD },
        { label: 'Timetable', icon: _jsx(Calendar, {}), view: ViewState.TIMETABLE },
        { label: 'Exams', icon: _jsx(GraduationCap, {}), view: ViewState.EXAMS },
        { label: 'Assignments', icon: _jsx(Files, {}), view: ViewState.ASSIGNMENTS },
        { label: 'AI Helper', icon: _jsx(MessageSquare, {}), view: ViewState.AI_HELP },
    ];
    const searchResults = useMemo(() => {
        if (!searchValue.trim())
            return [];
        const lowerQuery = searchValue.toLowerCase();
        const results = [];
        // Filter Courses
        COURSES.forEach(c => {
            if (c.name.toLowerCase().includes(lowerQuery) || c.code.toLowerCase().includes(lowerQuery)) {
                results.push({
                    icon: _jsx(BookOpen, { className: "w-6 h-6" }),
                    label: c.name,
                    description: `${c.code} • ${c.professor}`,
                    view: ViewState.COURSES
                });
            }
        });
        // Filter Assignments
        ASSIGNMENTS.forEach(a => {
            if (a.title.toLowerCase().includes(lowerQuery)) {
                results.push({
                    icon: _jsx(StickyNote, { className: "w-6 h-6" }),
                    label: a.title,
                    description: `Assignment • Due: ${a.dueDate}`,
                    view: ViewState.ASSIGNMENTS
                });
            }
        });
        // Filter Exams
        EXAM_RESULTS.forEach(e => {
            const course = COURSES.find(c => c.id === e.courseId);
            if (course?.name.toLowerCase().includes(lowerQuery)) {
                results.push({
                    icon: _jsx(Activity, { className: "w-6 h-6" }),
                    label: `${course.name} Result`,
                    description: `Grade: ${e.grade}`,
                    view: ViewState.EXAMS
                });
            }
        });
        // Static Navigation matches
        if ('attendance'.includes(lowerQuery)) {
            results.push({ icon: _jsx(Calendar, { className: "w-6 h-6" }), label: 'Attendance', description: 'View detailed attendance', view: ViewState.ATTENDANCE });
        }
        if ('fees'.includes(lowerQuery) || 'payment'.includes(lowerQuery)) {
            results.push({ icon: _jsx(FileText, { className: "w-6 h-6" }), label: 'Fee Portal', description: 'Pay semester fees', view: ViewState.FEES });
        }
        if ('profile'.includes(lowerQuery)) {
            results.push({ icon: _jsx(User, { className: "w-6 h-6" }), label: 'My Profile', description: 'View and edit profile', view: ViewState.PROFILE });
        }
        return results;
    }, [searchValue]);
    const handleShortcutClick = (view) => {
        onChangeView(view);
        onClose();
    };
    const handleResultSelect = (view) => {
        onChangeView(view);
        onClose();
    };
    return (_jsx(AnimatePresence, { mode: "wait", children: isOpen && (_jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.2 }, className: "fixed inset-0 z-[100] flex flex-col items-center justify-start pt-[15vh] bg-slate-900/40 backdrop-blur-sm", onClick: onClose, children: [_jsx(SVGFilter, {}), _jsxs("div", { onMouseEnter: () => setHovered(true), onMouseLeave: () => {
                        setHovered(false);
                        setHoveredShortcut(null);
                    }, onClick: (e) => e.stopPropagation(), style: { filter: 'url(#blob)' }, className: cn('w-full flex flex-col items-center justify-center gap-6 z-20 group relative px-4', 'max-w-3xl'), children: [_jsx("div", { className: "flex gap-4 mb-2", children: _jsx(AnimatePresence, { children: hovered && !searchValue && shortcuts.map((shortcut, index) => (_jsx(motion.div, { onMouseEnter: () => setHoveredShortcut(index), layout: true, initial: { scale: 0.7, opacity: 0, y: 20 }, animate: { scale: 1, opacity: 1, y: 0 }, exit: { scale: 0.7, opacity: 0, y: 10 }, transition: {
                                        duration: 0.4,
                                        type: 'spring',
                                        delay: index * 0.05
                                    }, children: _jsx(ShortcutButton, { icon: shortcut.icon, label: shortcut.label, onClick: () => handleShortcutClick(shortcut.view) }) }, `shortcut-${index}`))) }) }), _jsx(AnimatePresence, { mode: "popLayout", children: _jsxs(motion.div, { layoutId: "search-input-container", initial: { scale: 0.9, opacity: 0 }, animate: { scale: 1, opacity: 1 }, exit: { scale: 0.9, opacity: 0 }, transition: {
                                    layout: {
                                        duration: 0.5,
                                        type: 'spring',
                                        bounce: 0.2
                                    }
                                }, style: {
                                    borderRadius: '24px'
                                }, className: "w-full bg-white flex flex-col items-center justify-start z-10 relative shadow-2xl overflow-hidden", children: [_jsx(SpotlightInput, { placeholder: hoveredShortcut !== null
                                            ? shortcuts[hoveredShortcut].label
                                            : hoveredSearchResult !== null
                                                ? searchResults[hoveredSearchResult].label
                                                : 'Search courses, assignments, exams...', placeholderClassName: hoveredSearchResult !== null ? 'text-slate-800' : 'text-slate-400', hidePlaceholder: !(hoveredSearchResult !== null || !searchValue), value: searchValue, onChange: setSearchValue }), searchValue && (_jsx(SearchResultsContainer, { searchResults: searchResults, onHover: setHoveredSearchResult, onSelect: handleResultSelect }))] }) })] })] })) }));
};
