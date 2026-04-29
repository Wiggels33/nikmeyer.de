'use client';
import React from "react";
import {Box, Button, Typography} from "@mui/material";
import GeneralWrapper from "../ui/generalWrapper";
import {useAIDeepDive} from "../components/aiDeepDive/AIDeepDiveProvider";
import theme from "../../theme";

const AIDeepDiveSection = () => {
    const {open} = useAIDeepDive();

    return (
        <GeneralWrapper sx={{
            flexDirection : "column",
            justifyContent: "space-between",
            alignItems    : "flex-start",
            gap           : theme.spacing(3),
            overflow      : "hidden",
        }}>
            <Box sx={{
                position      : "absolute",
                inset         : 0,
                background    : "radial-gradient(ellipse at 30% 30%, rgba(190, 22, 207, 0.18) 0%, rgba(0, 3, 25, 0) 60%)",
                pointerEvents : "none",
            }}/>
            <Box sx={{position: "relative", zIndex: 1}}>
                <Typography
                    variant={"h2"}
                    color={"white"}
                    sx={{lineHeight: 1.1}}
                >
                    IN AI<br/>EINTAUCHEN
                </Typography>
                <Typography
                    variant={"body1"}
                    color={theme.palette.secondary.light}
                    sx={{mt: theme.spacing(2), opacity: 0.7, maxWidth: 480}}
                >
                    A short, immersive journey from theory to your everyday workflow.
                </Typography>
            </Box>
            <Button
                variant={"contained"}
                onClick={open}
                aria-label="AI Deep Dive starten"
                sx={{position: "relative", zIndex: 1}}
            >
                jetzt eintauchen
            </Button>
        </GeneralWrapper>
    );
};

export default AIDeepDiveSection;
