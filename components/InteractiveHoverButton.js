import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../lib/utils";
const InteractiveHoverButton = React.forwardRef(({ text = "Button", className, ...props }, ref) => {
    return (_jsxs("button", { ref: ref, className: cn("group relative w-full cursor-pointer overflow-hidden rounded-xl border border-amber-500/20 bg-slate-800 p-3.5 text-center font-semibold transition-colors hover:border-amber-500/50", className), ...props, children: [_jsx("span", { className: "inline-block translate-x-1 transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0 text-amber-500", children: text }), _jsxs("div", { className: "absolute top-0 left-0 z-10 flex h-full w-full translate-x-12 items-center justify-center gap-2 text-slate-900 opacity-0 transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100", children: [_jsx("span", { children: text }), _jsx(ArrowRight, { className: "w-4 h-4" })] }), _jsx("div", { className: "absolute left-[20%] top-[40%] h-2 w-2 scale-[1] rounded-lg bg-amber-500 transition-all duration-300 group-hover:left-[0%] group-hover:top-[0%] group-hover:h-full group-hover:w-full group-hover:scale-[1.8] group-hover:bg-amber-500" })] }));
});
InteractiveHoverButton.displayName = "InteractiveHoverButton";
export { InteractiveHoverButton };
