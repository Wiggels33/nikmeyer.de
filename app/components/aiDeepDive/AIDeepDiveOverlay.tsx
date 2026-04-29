'use client';
import React, {useEffect} from "react";
import {Box, IconButton} from "@mui/material";
import {useAIDeepDive} from "./AIDeepDiveProvider";

const AIDeepDiveOverlay = () => {
    const {isOpen, close} = useAIDeepDive();

    useEffect(() => {
        if (!isOpen) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                close();
            }
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [isOpen, close]);

    if (!isOpen) return null;

    return (
        <Box
            role="dialog"
            aria-modal="true"
            aria-label="AI Deep Dive"
            sx={{
                position       : "fixed",
                inset          : 0,
                zIndex         : 1300,
                width          : "100vw",
                height         : "100vh",
                background     : "#000319",
                color          : "#E4ECFF",
                overflow       : "hidden",
            }}
        >
            <IconButton
                aria-label="Close AI Deep Dive"
                onClick={close}
                sx={{
                    position    : "absolute",
                    top         : 24,
                    right       : 24,
                    width       : 44,
                    height      : 44,
                    color       : "#E4ECFF",
                    border      : "1px solid #363749",
                    borderRadius: "50%",
                    background  : "rgba(4, 7, 29, 0.6)",
                    fontSize    : "1.25rem",
                    lineHeight  : 1,
                    "&:hover"   : {
                        background : "rgba(190, 22, 207, 0.2)",
                        borderColor: "#BE16CF",
                    },
                }}
            >
                ×
            </IconButton>
        </Box>
    );
};

export default AIDeepDiveOverlay;
