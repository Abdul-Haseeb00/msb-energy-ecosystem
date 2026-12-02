import React, { useEffect } from "react";

export default function ModalCard({ children, isPage = false, noOverlay = false, onClose }) {
    // Lock scroll only for the root overlay owner
    useEffect(() => {
        if (isPage || noOverlay) return;
        const original = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = original; };
    }, [isPage, noOverlay]);

    const card = (
        <div
            className={`
                relative bg-white rounded-[20px] shadow-2xl overflow-hidden
                w-full max-w-[380px] min-h-[500px] max-h-[90vh]
                px-7 pt-8 pb-7
                flex flex-col
                ${isPage ? "" : "animate-[modalIn_0.25s_cubic-bezier(0.34,1.56,0.64,1)_both]"}
            `}
        >
            <style>{`
                @keyframes modalIn {
                    from { opacity: 0; transform: scale(0.92) translateY(12px); }
                    to   { opacity: 1; transform: scale(1)     translateY(0);     }
                }
                @keyframes overlayIn {
                    from { opacity: 0; }
                    to   { opacity: 1; }
                }
            `}</style>
            <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full bg-orange-500/5 pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-28 h-28 rounded-full bg-orange-500/4 pointer-events-none" />
            {/* overflow-y-auto lets tall forms (register) scroll inside the card */}
            <div className="relative flex flex-col flex-1 overflow-y-auto scrollbar-thin">
                {children}
            </div>
        </div>
    );

    if (isPage) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
                {card}
            </div>
        );
    }

    if (noOverlay) return card;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4 py-6 animate-[overlayIn_0.2s_ease-out_both]"
            onClick={(e) => { if (e.target === e.currentTarget && onClose) onClose(); }}
        >
            {card}
        </div>
    );
}