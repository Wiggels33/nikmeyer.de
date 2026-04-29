'use client';
import React, {ReactNode, useEffect, useState} from "react";
import {Box, Container, useMediaQuery} from "@mui/material";
import {useTheme} from "@mui/system";

interface IGridProps {
    children: ReactNode[];
}

const Grid = ({children}: IGridProps) => {

    const theme = useTheme();
    const [gridAreas, setGridAreas] = useState<string[]>([]);


    const isDesktop = useMediaQuery(theme.breakpoints.up('xl'));
    const isTablet = useMediaQuery(theme.breakpoints.between('lg', 'xl'));
    const isMd = useMediaQuery(theme.breakpoints.up('md'));

    const getGridAreas = () => {
        if (isDesktop) {
            return [
                "1 / 1 / 2 / 5", // AIDeepDiveSection (full-width row 1)
                "2 / 1 / 4 / 2", // ContactSection
                "2 / 2 / 3 / 3", // FromSection
                "2 / 3 / 3 / 4", // CvSection
                "2 / 4 / 4 / 5", // ProjectSection
                "3 / 2 / 5 / 4", // HeroSection
                "4 / 1 / 6 / 2", // NewsSection
                "5 / 2 / 6 / 3", // CustomerSection
                "4 / 4 / 5 / 5", // TechStackSection
                "5 / 3 / 6 / 5", // FooterSection
            ];
        } else if (isTablet) {
            return [
                "1 / 1 / 2 / 4", // AIDeepDiveSection (full-width row 1)
                "2 / 1 / 4 / 2", // ContactSection
                "2 / 2 / 3 / 3", // FromSection
                "2 / 3 / 3 / 4", // CvSection
                "5 / 1 / 7 / 2", // ProjectSection
                "3 / 2 / 5 / 4", // HeroSection
                "5 / 2 / 6 / 4", // NewsSection
                "4 / 1 / 5 / 2", // CustomerSection
                "6 / 2 / 7 / 4", // TechStackSection
            ]
        } else if (isMd) {
            return [
                "1 / 1 / 2 / 3", // AIDeepDiveSection (full-width row 1)
                "5 / 1 / 7 / 2", // ContactSection
                "2 / 1 / 3 / 2", // FromSection
                "2 / 2 / 3 / 3", // CvSection
                "6 / 2 / 8 / 3", // ProjectSection
                "3 / 1 / 5 / 3", // HeroSection
                "7 / 1 / 9 / 2", // NewsSection
                "8 / 2 / 9 / 3", // CustomerSection
                "5 / 2 / 6 / 3", // TechStackSection
                "9 / 1 / 10 / 3", // FooterSection
            ]
        } else {
            return [
                "1 / 1 / 2 / 2",   // AIDeepDiveSection
                "2 / 1 / 3 / 2",   // ContactSection
                "3 / 1 / 4 / 2",   // FromSection
                "4 / 1 / 5 / 2",   // CvSection
                "5 / 1 / 7 / 2",   // ProjectSection
                "7 / 1 / 8 / 2",   // HeroSection
                "8 / 1 / 10 / 2",  // NewsSection
                "10 / 1 / 12 / 2", // CustomerSection
                "12 / 1 / 13 / 2", // TechStackSection
                "13 / 1 / 15 / 2", // FooterSection
            ]

        }
    }

    useEffect(() => {
        const handleResize = () => {
            setGridAreas(getGridAreas());
        };

        // Set initial grid areas
        handleResize();

        // Add event listener
        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => window.removeEventListener('resize', handleResize);
    }, [isDesktop, isTablet]); //

    return (
        <Box

            sx={{
                display                       : "grid",
                gridColumn                    : 4,
                gridRow                       : "repeat(5, 220px)",
                gap                           : theme.spacing(4),
                gridTemplateRows              : 'repeat(5, 220px)',
                minWidth                      : "324px",
                padding                       : 0,
                [theme.breakpoints.down('xl')]: {
                    gridTemplateColumns: 'repeat(3, 324px)',
                    gridTemplateRows   : 'repeat(6, 220px)',
                },
                [theme.breakpoints.down('lg')]: {
                    gridTemplateColumns: 'repeat(2, 324px)',
                    gridTemplateRows   : 'repeat(9, 220px)',
                },
                [theme.breakpoints.down('md')]: {
                    gridTemplateColumns: 'repeat(1, 324px)',
                    gridTemplateRows   : 'repeat(14, 220px)',
                }
            }}
        >
            {React.Children.map(children, (child, index) => (
                <>
                    <Container
                        disableGutters
                        component={"section"}
                        sx={{
                            gridArea: gridAreas[index],
                            height  : '100%',
                            minWidth: '324px',
                            padding : 0
                        }}>
                        {child}
                    </Container>
                </>
            ))}
        </Box>
    );
}

export default Grid;
