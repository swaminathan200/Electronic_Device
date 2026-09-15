import React from "react";
import {
    Box,
    Container,
    Typography,
    Card,
    CardContent,
    ThemeProvider,
    createTheme,
} from "@mui/material";

import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import RecyclingIcon from "@mui/icons-material/Recycling";
import HandshakeIcon from "@mui/icons-material/Handshake";
import DevicesIcon from "@mui/icons-material/Devices";
import SecurityIcon from "@mui/icons-material/Security";

const BLUE = "#0866FF";
const DARK = "#0F172A";
const TEXT = "#475569";
const LIGHT_BLUE = "#F1F7FF";
const BORDER = "#E2EAF5";

const theme = createTheme({
    typography: {
        fontFamily: "Poppins, Roboto, Arial, sans-serif",
    },
    palette: {
        primary: {
            main: BLUE,
        },
    },
});

const trustPoints = [
    {
        icon: <VerifiedUserIcon />,
        title: "Trusted Process",
        text: "A simple and transparent device evaluation process.",
    },
    {
        icon: <RecyclingIcon />,
        title: "Responsible Reuse",
        text: "We help give old electronics a better second life.",
    },
    {
        icon: <HandshakeIcon />,
        title: "Fair Experience",
        text: "We focus on clear communication and fair evaluation.",
    },
];

const services = [
    {
        icon: <DevicesIcon />,
        title: "Damaged Devices",
        text: "We accept electronic devices with physical damage, broken screens, damaged ports and other issues.",
    },
    {
        icon: <SecurityIcon />,
        title: "Non-Working Devices",
        text: "Devices that do not power on, have hardware problems or are completely non-functional can be evaluated.",
    },
    {
        icon: <RecyclingIcon />,
        title: "Old Electronics",
        text: "We accept old and outdated electronic devices that are no longer useful to you.",
    },
];

const About = () => {
    return (
        <ThemeProvider theme={theme}>
            <Box
                sx={{
                    width: "100%",
                    backgroundColor: "#FFFFFF",
                    overflow: "hidden",
                }}
            >
                {/* ================= ABOUT HEADER ================= */}
                <Box
                    sx={{
                        width: "100%",
                        background:
                            "linear-gradient(135deg, #F8FBFF 0%, #EEF6FF 100%)",
                        py: {
                            xs: 6,
                            sm: 7,
                            md: 9,
                        },
                    }}
                >
                    <Container
                        maxWidth="xl"
                        sx={{
                            px: {
                                xs: 2,
                                sm: 3,
                                md: 4,
                                lg: 10,
                            },
                        }}
                    >
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    md: "1.05fr 0.95fr",
                                },
                                alignItems: "center",
                                gap: {
                                    xs: 4,
                                    md: 3,
                                    lg: 4,
                                },
                            }}
                        >
                            {/* LEFT CONTENT */}
                            <Box>
                                <Typography
                                    sx={{
                                        fontSize: {
                                            xs: 13,
                                            sm: 14,
                                        },
                                        fontWeight: 700,
                                        color: BLUE,
                                        letterSpacing: "2px",
                                        mb: 1.5,
                                    }}
                                >
                                    ABOUT US
                                </Typography>

                                <Typography
                                    component="h1"
                                    sx={{
                                        fontSize: {
                                            xs: "34px",
                                            sm: "42px",
                                            md: "50px",
                                            lg: "54px",
                                        },
                                        lineHeight: 1.12,
                                        fontWeight: 800,
                                        color: DARK,
                                        mb: 2.5,
                                        maxWidth: "620px",
                                    }}
                                >
                                    Giving Old Devices a New Purpose
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: {
                                            xs: "15px",
                                            sm: "16px",
                                            md: "17px",
                                        },
                                        lineHeight: 1.8,
                                        color: TEXT,
                                        maxWidth: "600px",
                                    }}
                                >
                                    We buy damaged, non-working and old electronic devices and
                                    help them find a better purpose through responsible reuse
                                    and recycling.
                                </Typography>
                            </Box>

                            {/* RIGHT DEVICE VISUAL */}
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: {
                                        xs: "center",
                                        md: "flex-end",
                                    },
                                }}
                            >
                                <Box
                                    sx={{
                                        width: {
                                            xs: 280,
                                            sm: 340,
                                            md: 390,
                                            lg: 420,
                                        },
                                        height: {
                                            xs: 230,
                                            sm: 280,
                                            md: 310,
                                            lg: 325,
                                        },
                                        borderRadius: "28px",
                                        background:
                                            "linear-gradient(145deg, #FFFFFF 0%, #EAF3FF 100%)",
                                        border: `1px solid ${BORDER}`,
                                        boxShadow:
                                            "0 25px 60px rgba(15, 23, 42, 0.10)",
                                        position: "relative",
                                        overflow: "hidden",
                                    }}
                                >
                                    {/* LAPTOP SCREEN */}
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            width: {
                                                xs: 170,
                                                sm: 205,
                                                md: 235,
                                                lg: 250,
                                            },
                                            height: {
                                                xs: 105,
                                                sm: 125,
                                                md: 140,
                                                lg: 150,
                                            },
                                            backgroundColor: "#D9E8FA",
                                            border: "7px solid #8BA9C8",
                                            borderRadius: "12px",
                                            left: "50%",
                                            top: "43%",
                                            transform:
                                                "translate(-50%, -50%) rotate(-4deg)",
                                            boxShadow:
                                                "0 15px 25px rgba(15, 23, 42, 0.15)",
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: "55%",
                                                height: "7px",
                                                borderRadius: "10px",
                                                backgroundColor: BLUE,
                                                position: "absolute",
                                                top: "35%",
                                                left: "22%",
                                                opacity: 0.75,
                                            }}
                                        />

                                        <Box
                                            sx={{
                                                width: "35%",
                                                height: "7px",
                                                borderRadius: "10px",
                                                backgroundColor: "#9CB7D5",
                                                position: "absolute",
                                                top: "50%",
                                                left: "32%",
                                            }}
                                        />
                                    </Box>

                                    {/* LAPTOP BASE */}
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            width: {
                                                xs: 205,
                                                sm: 245,
                                                md: 280,
                                                lg: 295,
                                            },
                                            height: "12px",
                                            backgroundColor: "#7895B4",
                                            borderRadius: "0 0 15px 15px",
                                            left: "50%",
                                            top: "67%",
                                            transform: "translateX(-50%)",
                                        }}
                                    />

                                    {/* PHONE */}
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            width: {
                                                xs: 55,
                                                sm: 65,
                                                md: 70,
                                            },
                                            height: {
                                                xs: 105,
                                                sm: 120,
                                                md: 132,
                                            },
                                            backgroundColor: "#FFFFFF",
                                            border: "5px solid #5F7FA4",
                                            borderRadius: "12px",
                                            right: {
                                                xs: 18,
                                                sm: 28,
                                                md: 32,
                                            },
                                            bottom: {
                                                xs: 22,
                                                sm: 28,
                                                md: 30,
                                            },
                                            transform: "rotate(9deg)",
                                            boxShadow:
                                                "0 12px 25px rgba(15, 23, 42, 0.12)",
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: "55%",
                                                height: "5px",
                                                borderRadius: "10px",
                                                backgroundColor: BLUE,
                                                position: "absolute",
                                                top: "35%",
                                                left: "22%",
                                            }}
                                        />
                                    </Box>

                                    {/* DECORATIVE CIRCLES */}
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            width: 65,
                                            height: 65,
                                            borderRadius: "50%",
                                            backgroundColor:
                                                "rgba(8, 102, 255, 0.10)",
                                            top: 20,
                                            right: 25,
                                        }}
                                    />

                                    <Box
                                        sx={{
                                            position: "absolute",
                                            width: 40,
                                            height: 40,
                                            borderRadius: "50%",
                                            backgroundColor:
                                                "rgba(8, 102, 255, 0.12)",
                                            bottom: 20,
                                            left: 25,
                                        }}
                                    />
                                </Box>
                            </Box>
                        </Box>
                    </Container>
                </Box>

                {/* ================= TRUST BAR ================= */}
                <Box
                    sx={{
                        width: "100%",
                        borderTop: `1px solid ${BORDER}`,
                        borderBottom: `1px solid ${BORDER}`,
                        backgroundColor: "#FFFFFF",
                    }}
                >
                    <Container
                        maxWidth="xl"
                        sx={{
                            px: {
                                xs: 4,
                                sm: 6,
                                md: 8,
                                lg: 10,
                            },
                        }}
                    >
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "repeat(3, 1fr)",
                                },
                            }}
                        >
                            {trustPoints.map((item, index) => (
                                <Box
                                    key={item.title}
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1.5,
                                        py: {
                                            xs: 2.5,
                                            sm: 3,
                                        },
                                        px: {
                                            xs: 1,
                                            sm: 2,
                                            md: 2.5,
                                        },
                                        borderRight: {
                                            sm:
                                                index !== trustPoints.length - 1
                                                    ? `1px solid ${BORDER}`
                                                    : "none",
                                        },
                                        borderBottom: {
                                            xs:
                                                index !== trustPoints.length - 1
                                                    ? `1px solid ${BORDER}`
                                                    : "none",
                                            sm: "none",
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 42,
                                            height: 42,
                                            borderRadius: "12px",
                                            backgroundColor: LIGHT_BLUE,
                                            color: BLUE,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                        }}
                                    >
                                        {item.icon}
                                    </Box>

                                    <Box>
                                        <Typography
                                            sx={{
                                                fontSize: 14,
                                                fontWeight: 700,
                                                color: DARK,
                                                mb: 0.3,
                                            }}
                                        >
                                            {item.title}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                fontSize: 12.5,
                                                lineHeight: 1.5,
                                                color: TEXT,
                                            }}
                                        >
                                            {item.text}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                    </Container>
                </Box>

                {/* ================= WHO WE ARE ================= */}
                <Box
                    sx={{
                        width: "100%",
                        py: {
                            xs: 6,
                            sm: 7,
                            md: 9,
                        },
                        backgroundColor: "#FFFFFF",
                    }}
                >
                    <Container
                        maxWidth="xl"
                        sx={{
                            px: {
                                xs: 4,
                                sm: 6,
                                md: 8,
                                lg: 10,
                            },
                        }}
                    >
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    md: "0.95fr 1.05fr",
                                },
                                alignItems: "center",
                                gap: {
                                    xs: 3,
                                    md: 2.5,
                                    lg: 3,
                                },
                            }}
                        >
                            {/* LEFT VISUAL */}
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: {
                                        xs: "center",
                                        md: "flex-start",
                                    },
                                }}
                            >
                                <Box
                                    sx={{
                                        width: {
                                            xs: 285,
                                            sm: 350,
                                            md: 410,
                                            lg: 430,
                                        },
                                        height: {
                                            xs: 270,
                                            sm: 320,
                                            md: 360,
                                            lg: 370,
                                        },
                                        borderRadius: "28px",
                                        background:
                                            "linear-gradient(145deg, #F4F8FF 0%, #E8F2FF 100%)",
                                        border: `1px solid ${BORDER}`,
                                        position: "relative",
                                        overflow: "hidden",
                                        boxShadow:
                                            "0 20px 50px rgba(15, 23, 42, 0.08)",
                                    }}
                                >
                                    {/* MAIN EVALUATION CARD */}
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            width: {
                                                xs: 210,
                                                sm: 250,
                                                md: 280,
                                                lg: 295,
                                            },
                                            height: {
                                                xs: 145,
                                                sm: 170,
                                                md: 190,
                                            },
                                            borderRadius: "18px",
                                            backgroundColor: "#FFFFFF",
                                            border: `1px solid ${BORDER}`,
                                            left: "50%",
                                            top: "50%",
                                            transform:
                                                "translate(-50%, -50%)",
                                            boxShadow:
                                                "0 15px 35px rgba(15, 23, 42, 0.10)",
                                            p: {
                                                xs: 2,
                                                md: 2.5,
                                            },
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: {
                                                    xs: 12,
                                                    md: 14,
                                                },
                                                fontWeight: 700,
                                                color: DARK,
                                                mb: 2,
                                            }}
                                        >
                                            Device Evaluation
                                        </Typography>

                                        {[70, 55, 82].map((width, index) => (
                                            <Box
                                                key={index}
                                                sx={{
                                                    mb: 1.5,
                                                    width: "100%",
                                                    height: 9,
                                                    borderRadius: "20px",
                                                    backgroundColor: "#EDF3FA",
                                                    overflow: "hidden",
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        width: `${width}%`,
                                                        height: "100%",
                                                        borderRadius: "20px",
                                                        backgroundColor: BLUE,
                                                        opacity:
                                                            index === 1 ? 0.65 : 0.85,
                                                    }}
                                                />
                                            </Box>
                                        ))}

                                        <Box
                                            sx={{
                                                mt: 2,
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontSize: 11,
                                                    color: TEXT,
                                                }}
                                            >
                                                Transparent Process
                                            </Typography>

                                            <Box
                                                sx={{
                                                    width: 28,
                                                    height: 28,
                                                    borderRadius: "50%",
                                                    backgroundColor: LIGHT_BLUE,
                                                    color: BLUE,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                }}
                                            >
                                                <VerifiedUserIcon
                                                    sx={{
                                                        fontSize: 17,
                                                    }}
                                                />
                                            </Box>
                                        </Box>
                                    </Box>

                                    {/* DECORATIVE CIRCLES */}
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            width: 80,
                                            height: 80,
                                            borderRadius: "50%",
                                            backgroundColor:
                                                "rgba(8, 102, 255, 0.10)",
                                            top: -25,
                                            left: -20,
                                        }}
                                    />

                                    <Box
                                        sx={{
                                            position: "absolute",
                                            width: 65,
                                            height: 65,
                                            borderRadius: "50%",
                                            backgroundColor:
                                                "rgba(8, 102, 255, 0.08)",
                                            bottom: -15,
                                            right: -10,
                                        }}
                                    />
                                </Box>
                            </Box>

                            {/* RIGHT CONTENT */}
                            <Box>
                                <Typography
                                    sx={{
                                        fontSize: {
                                            xs: 13,
                                            sm: 14,
                                        },
                                        fontWeight: 700,
                                        color: BLUE,
                                        letterSpacing: "1.5px",
                                        mb: 1.2,
                                    }}
                                >
                                    WHO WE ARE
                                </Typography>

                                <Typography
                                    component="h2"
                                    sx={{
                                        fontSize: {
                                            xs: "30px",
                                            sm: "36px",
                                            md: "40px",
                                            lg: "42px",
                                        },
                                        lineHeight: 1.18,
                                        fontWeight: 800,
                                        color: DARK,
                                        mb: 2,
                                    }}
                                >
                                    A Simple Way to Give Electronics a Second Chance
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: {
                                            xs: "14px",
                                            sm: "15px",
                                            md: "16px",
                                        },
                                        lineHeight: 1.8,
                                        color: TEXT,
                                        mb: 2.5,
                                    }}
                                >
                                    We make it easier for people to sell their unwanted
                                    electronic devices, even when those devices are damaged,
                                    old or no longer working.
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: {
                                            xs: "14px",
                                            sm: "15px",
                                            md: "16px",
                                        },
                                        lineHeight: 1.8,
                                        color: TEXT,
                                        mb: 3,
                                    }}
                                >
                                    Our focus is on responsible device buyback, transparent
                                    evaluation and helping reduce unnecessary electronic waste.
                                </Typography>

                                {/* MISSION / VISION / VALUES */}
                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: {
                                            xs: "1fr",
                                            sm: "repeat(3, 1fr)",
                                        },
                                        gap: 1.5,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            p: 2,
                                            borderRadius: "14px",
                                            backgroundColor: LIGHT_BLUE,
                                            border: `1px solid ${BORDER}`,
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: 13,
                                                fontWeight: 700,
                                                color: DARK,
                                                mb: 0.7,
                                            }}
                                        >
                                            Our Mission
                                        </Typography>

                                        <Typography
                                            sx={{
                                                fontSize: 12,
                                                lineHeight: 1.6,
                                                color: TEXT,
                                            }}
                                        >
                                            Make device selling simple and transparent.
                                        </Typography>
                                    </Box>

                                    <Box
                                        sx={{
                                            p: 2,
                                            borderRadius: "14px",
                                            backgroundColor: LIGHT_BLUE,
                                            border: `1px solid ${BORDER}`,
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: 13,
                                                fontWeight: 700,
                                                color: DARK,
                                                mb: 0.7,
                                            }}
                                        >
                                            Our Vision
                                        </Typography>

                                        <Typography
                                            sx={{
                                                fontSize: 12,
                                                lineHeight: 1.6,
                                                color: TEXT,
                                            }}
                                        >
                                            Reduce unnecessary electronic waste.
                                        </Typography>
                                    </Box>

                                    <Box
                                        sx={{
                                            p: 2,
                                            borderRadius: "14px",
                                            backgroundColor: LIGHT_BLUE,
                                            border: `1px solid ${BORDER}`,
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: 13,
                                                fontWeight: 700,
                                                color: DARK,
                                                mb: 0.7,
                                            }}
                                        >
                                            Our Values
                                        </Typography>

                                        <Typography
                                            sx={{
                                                fontSize: 12,
                                                lineHeight: 1.6,
                                                color: TEXT,
                                            }}
                                        >
                                            Trust, fairness and responsible reuse.
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Container>
                </Box>

                {/* ================= WHAT WE DO ================= */}
                <Box
                    sx={{
                        width: "100%",
                        backgroundColor: "#F8FBFF",
                        py: {
                            xs: 6,
                            sm: 7,
                            md: 9,
                        },
                    }}
                >
                    <Container
                        maxWidth="xl"
                        sx={{
                            px: {
                                xs: 4,
                                sm: 6,
                                md: 8,
                                lg: 10,
                            },
                        }}
                    >
                        {/* SECTION TITLE */}
                        <Box
                            sx={{
                                textAlign: "center",
                                mb: {
                                    xs: 4.5,
                                    md: 5.5,
                                },
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: {
                                        xs: 13,
                                        sm: 14,
                                    },
                                    fontWeight: 700,
                                    color: BLUE,
                                    letterSpacing: "1.8px",
                                    mb: 1.2,
                                }}
                            >
                                WHAT WE DO
                            </Typography>

                            <Typography
                                component="h2"
                                sx={{
                                    fontSize: {
                                        xs: "30px",
                                        sm: "36px",
                                        md: "42px",
                                    },
                                    lineHeight: 1.2,
                                    fontWeight: 800,
                                    color: DARK,
                                    mb: 1.5,
                                }}
                            >
                                Devices We Accept
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: {
                                        xs: "14px",
                                        sm: "15px",
                                        md: "16px",
                                    },
                                    lineHeight: 1.7,
                                    color: TEXT,
                                    maxWidth: "680px",
                                    mx: "auto",
                                }}
                            >
                                We focus on buying damaged, non-working and old electronic
                                devices that may no longer be useful to you.
                            </Typography>
                        </Box>

                        {/* SERVICE CARDS */}
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "repeat(2, 1fr)",
                                    md: "repeat(3, 1fr)",
                                },
                                gap: {
                                    xs: 2.5,
                                    md: 3,
                                },
                            }}
                        >
                            {services.map((service) => (
                                <Card
                                    key={service.title}
                                    elevation={0}
                                    sx={{
                                        height: "100%",
                                        borderRadius: "18px",
                                        border: `1px solid ${BORDER}`,
                                        backgroundColor: "#FFFFFF",
                                        transition: "all 0.3s ease",
                                        "&:hover": {
                                            transform: "translateY(-6px)",
                                            borderColor:
                                                "rgba(8, 102, 255, 0.35)",
                                            boxShadow:
                                                "0 18px 40px rgba(15, 23, 42, 0.08)",
                                        },
                                    }}
                                >
                                    <CardContent
                                        sx={{
                                            p: {
                                                xs: 2.5,
                                                md: 3,
                                            },
                                            "&:last-child": {
                                                pb: {
                                                    xs: 2.5,
                                                    md: 3,
                                                },
                                            },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 52,
                                                height: 52,
                                                borderRadius: "14px",
                                                backgroundColor: LIGHT_BLUE,
                                                color: BLUE,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                mb: 2.2,
                                            }}
                                        >
                                            {service.icon}
                                        </Box>

                                        <Typography
                                            sx={{
                                                fontSize: {
                                                    xs: 17,
                                                    md: 18,
                                                },
                                                fontWeight: 700,
                                                color: DARK,
                                                mb: 1,
                                            }}
                                        >
                                            {service.title}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                fontSize: 13.5,
                                                lineHeight: 1.75,
                                                color: TEXT,
                                            }}
                                        >
                                            {service.text}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            ))}
                        </Box>
                    </Container>
                </Box>
            </Box>
        </ThemeProvider>
    );
};

export default About;