import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Box,
    Container,
    Typography,
    TextField,
    Button,
    MenuItem,
    ThemeProvider,
    createTheme,
} from "@mui/material";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RecyclingOutlinedIcon from "@mui/icons-material/Recycling";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgent";
const BLUE = "#0866FF";
const NAVY = "#0B172A";
const TEXT = "#526071";
const BORDER = "#DDE5EF";
const LIGHT = "#F5F8FC";
const WHITE = "#FFFFFF";
const theme = createTheme({
    palette: {
        primary: {
            main: BLUE,
            dark: "#0554D8",
        },
        text: {
            primary: NAVY,
            secondary: TEXT,
        },
    },
    typography: {
        fontFamily: '"Poppins", "Roboto", "Arial", sans-serif',
    },
});
const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        device: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const devices = [
        "Laptop",
        "Desktop Computer",
        "Mobile Phone",
        "Tablet",
        "Monitor",
        "Printer",
        "Hard Disk / SSD",
        "Other Electronic Device",
    ];
    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };
    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({
                name: "",
                phone: "",
                email: "",
                device: "",
                message: "",
            });
        }, 4000);
    };
    const inputStyle = {
        "& .MuiOutlinedInput-root": {
            borderRadius: "8px",
            backgroundColor: WHITE,
            minHeight: 52,
            "& fieldset": {
                borderColor: BORDER,
            },
            "&:hover fieldset": {
                borderColor: "#AFC0D4",
            },
            "&.Mui-focused fieldset": {
                borderColor: BLUE,
                borderWidth: "1px",
            },
        },
        "& .MuiInputLabel-root": {
            color: "#718096",
            fontSize: 13,
        },
        "& .MuiInputLabel-root.Mui-focused": {
            color: BLUE,
        },
    };
    return (
        <ThemeProvider theme={theme}>
            <Box
                sx={{
                    width: "100%",
                    minHeight: "100vh",
                    backgroundColor: WHITE,
                    color: NAVY,
                    overflow: "hidden",
                }}
            >
                {/* =====================================================
            TOP INTRODUCTION
        ====================================================== */}
                <motion.div
                    initial={{ opacity: 0, y: -25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                >
                    <Box
                        sx={{
                            width: "100%",
                            backgroundColor: WHITE,
                            borderBottom: `1px solid ${BORDER}`,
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
                                    py: {
                                        xs: 5,
                                        sm: 6,
                                        md: 7,
                                    },
                                }}
                            >
                                {/* Small Label */}
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1,
                                        mb: 2.5,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 30,
                                            height: 2,
                                            backgroundColor: BLUE,
                                            flexShrink: 0,
                                        }}
                                    />
                                    <Typography
                                        sx={{
                                            fontSize: 12,
                                            fontWeight: 800,
                                            color: BLUE,
                                            letterSpacing: "2px",
                                        }}
                                    >
                                        CONTACT
                                    </Typography>
                                </Box>
                                {/* Heading + Description */}
                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: {
                                            xs: "1fr",
                                            md: "1.35fr 0.65fr",
                                        },
                                        gap: {
                                            xs: 3,
                                            md: 5,
                                        },
                                        alignItems: "end",
                                    }}
                                >
                                    <Typography
                                        component="h1"
                                        sx={{
                                            fontSize: {
                                                xs: "36px",
                                                sm: "46px",
                                                md: "58px",
                                                lg: "64px",
                                            },
                                            lineHeight: 1.08,
                                            fontWeight: 800,
                                            letterSpacing: "-2px",
                                            color: NAVY,
                                            maxWidth: "800px",
                                        }}
                                    >
                                        Let&apos;s talk about your device.
                                    </Typography>
                                    <Typography
                                        sx={{
                                            fontSize: {
                                                xs: 14,
                                                md: 15,
                                            },
                                            lineHeight: 1.8,
                                            color: TEXT,
                                            maxWidth: "400px",
                                            pb: 0.5,
                                        }}
                                    >
                                        Have a damaged, non-working or old electronic device?
                                        Send us the details and our team will guide you through
                                        the next step.
                                    </Typography>
                                </Box>
                            </Box>
                        </Container>
                    </Box>
                </motion.div>
                {/* =====================================================
            MAIN CONTACT AREA
        ====================================================== */}
                <Container
                    maxWidth="xl"
                    sx={{
                        px: {
                            xs: 4,
                            sm: 6,
                            md: 8,
                            lg: 10,
                        },
                        py: {
                            xs: 5,
                            sm: 6,
                            md: 8,
                        },
                    }}
                >
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                md: "0.75fr 1.25fr",
                            },
                            gap: {
                                xs: 5,
                                md: 6,
                                lg: 7,
                            },
                            alignItems: "start",
                        }}
                    >
                        {/* =================================================
                LEFT INFORMATION
            ================================================== */}
                        <motion.div
                            initial={{ opacity: 0, x: -35 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                        >
                            <Box>
                                <Typography
                                    sx={{
                                        fontSize: 18,
                                        fontWeight: 800,
                                        color: NAVY,
                                        mb: 1,
                                    }}
                                >
                                    Get in touch
                                </Typography>
                                <Typography
                                    sx={{
                                        fontSize: 13.5,
                                        lineHeight: 1.8,
                                        color: TEXT,
                                        maxWidth: "430px",
                                        mb: 4,
                                    }}
                                >
                                    We keep the process simple. Share your device information
                                    with us and our team will get in touch with you.
                                </Typography>
                                {/* CONTACT DETAILS */}
                                <Box
                                    sx={{
                                        borderTop: `1px solid ${BORDER}`,
                                    }}
                                >
                                    {/* PHONE */}
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2,
                                            py: 2.5,
                                            borderBottom: `1px solid ${BORDER}`,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 42,
                                                height: 42,
                                                borderRadius: "8px",
                                                backgroundColor: LIGHT,
                                                color: BLUE,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                flexShrink: 0,
                                            }}
                                        >
                                            <PhoneOutlinedIcon sx={{ fontSize: 21 }} />
                                        </Box>
                                        <Box>
                                            <Typography
                                                sx={{
                                                    fontSize: 11,
                                                    fontWeight: 700,
                                                    color: TEXT,
                                                    mb: 0.4,
                                                }}
                                            >
                                                PHONE
                                            </Typography>
                                            <Typography
                                                sx={{
                                                    fontSize: 14,
                                                    fontWeight: 700,
                                                    color: NAVY,
                                                }}
                                            >
                                                +91 81221 22624
                                            </Typography>
                                        </Box>
                                    </Box>
                                    {/* EMAIL */}
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2,
                                            py: 2.5,
                                            borderBottom: `1px solid ${BORDER}`,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 42,
                                                height: 42,
                                                borderRadius: "8px",
                                                backgroundColor: LIGHT,
                                                color: BLUE,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                flexShrink: 0,
                                            }}
                                        >
                                            <EmailOutlinedIcon sx={{ fontSize: 21 }} />
                                        </Box>
                                        <Box sx={{ minWidth: 0 }}>
                                            <Typography
                                                sx={{
                                                    fontSize: 11,
                                                    fontWeight: 700,
                                                    color: TEXT,
                                                    mb: 0.4,
                                                }}
                                            >
                                                EMAIL
                                            </Typography>
                                            <Typography
                                                sx={{
                                                    fontSize: 14,
                                                    fontWeight: 700,
                                                    color: NAVY,
                                                    wordBreak: "break-word",
                                                }}
                                            >
                                                Bismiscrapmyd@gmail.com
                                            </Typography>
                                        </Box>
                                    </Box>
                                    {/* LOCATION */}
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2,
                                            py: 2.5,
                                            borderBottom: `1px solid ${BORDER}`,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 42,
                                                height: 42,
                                                borderRadius: "8px",
                                                backgroundColor: LIGHT,
                                                color: BLUE,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                flexShrink: 0,
                                            }}
                                        >
                                            <LocationOnOutlinedIcon sx={{ fontSize: 21 }} />
                                        </Box>
                                        <Box>
                                            <Typography
                                                sx={{
                                                    fontSize: 11,
                                                    fontWeight: 700,
                                                    color: TEXT,
                                                    mb: 0.4,
                                                }}
                                            >
                                                LOCATION
                                            </Typography>
                                            <Typography
                                                sx={{
                                                    fontSize: 14,
                                                    fontWeight: 700,
                                                    color: NAVY,
                                                }}
                                            >
                                                No.5 JK Garden Keenikarai, Mayiladuthurai, Tamil Nadu 609001
                                            </Typography>
                                        </Box>
                                    </Box>
                                    {/* WORKING HOURS */}
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2,
                                            py: 2.5,
                                            borderBottom: `1px solid ${BORDER}`,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 42,
                                                height: 42,
                                                borderRadius: "8px",
                                                backgroundColor: LIGHT,
                                                color: BLUE,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                flexShrink: 0,
                                            }}
                                        >
                                            <AccessTimeOutlinedIcon sx={{ fontSize: 21 }} />
                                        </Box>
                                        <Box>
                                            <Typography
                                                sx={{
                                                    fontSize: 11,
                                                    fontWeight: 700,
                                                    color: TEXT,
                                                    mb: 0.4,
                                                }}
                                            >
                                                WORKING HOURS
                                            </Typography>
                                            <Typography
                                                sx={{
                                                    fontSize: 14,
                                                    fontWeight: 700,
                                                    color: NAVY,
                                                }}
                                            >
                                                Monday - Saturday, 9AM - 7PM
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Box>
                                {/* TRUST MESSAGE */}
                                <Box
                                    sx={{
                                        mt: 4,
                                        display: "flex",
                                        alignItems: "flex-start",
                                        gap: 1.5,
                                        p: 2,
                                        backgroundColor: LIGHT,
                                        borderLeft: `3px solid ${BLUE}`,
                                    }}
                                >
                                    <RecyclingOutlinedIcon
                                        sx={{
                                            color: BLUE,
                                            fontSize: 21,
                                            mt: 0.1,
                                        }}
                                    />
                                    <Box>
                                        <Typography
                                            sx={{
                                                fontSize: 12.5,
                                                fontWeight: 800,
                                                color: NAVY,
                                                mb: 0.4,
                                            }}
                                        >
                                            Responsible Device Buyback
                                        </Typography>
                                        <Typography
                                            sx={{
                                                fontSize: 11.5,
                                                lineHeight: 1.6,
                                                color: TEXT,
                                            }}
                                        >
                                            We help unwanted electronics move toward responsible
                                            reuse and recycling.
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </motion.div>
                        {/* =================================================
                RIGHT FORM
            ================================================== */}
                        <motion.div
                            initial={{ opacity: 0, x: 35 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                        >
                            <Box
                                sx={{
                                    border: `1px solid ${BORDER}`,
                                    backgroundColor: "#FCFDFE",
                                    p: {
                                        xs: 2.5,
                                        sm: 3.5,
                                        md: 4,
                                        lg: 5,
                                    },
                                }}
                            >
                                <AnimatePresence mode="wait">
                                    {submitted ? (
                                        /* ================= SUCCESS ================= */
                                        <motion.div
                                            key="success"
                                            initial={{ opacity: 0, scale: 0.96, y: 15 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.96, y: -10 }}
                                            transition={{ duration: 0.45, ease: "easeOut" }}
                                        >
                                            <Box
                                                sx={{
                                                    minHeight: 470,
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    justifyContent: "center",
                                                    alignItems: "center",
                                                    textAlign: "center",
                                                    px: 2,
                                                }}
                                            >
                                                <CheckCircleIcon
                                                    sx={{
                                                        fontSize: 70,
                                                        color: "#16A34A",
                                                        mb: 2.5,
                                                    }}
                                                />
                                                <Typography
                                                    sx={{
                                                        fontSize: {
                                                            xs: 25,
                                                            sm: 30,
                                                        },
                                                        fontWeight: 800,
                                                        color: NAVY,
                                                        mb: 1,
                                                    }}
                                                >
                                                    Enquiry Received
                                                </Typography>
                                                <Typography
                                                    sx={{
                                                        maxWidth: 450,
                                                        fontSize: 13.5,
                                                        lineHeight: 1.8,
                                                        color: TEXT,
                                                    }}
                                                >
                                                    Thank you for contacting us. Our team will review your
                                                    device details and get back to you shortly.
                                                </Typography>
                                            </Box>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="form"
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            transition={{ duration: 0.45, ease: "easeOut" }}
                                        >
                                            <>
                                                {/* FORM HEADER */}
                                                <Box
                                                    sx={{
                                                        mb: 3.5,
                                                    }}
                                                >
                                                    <Typography
                                                        sx={{
                                                            fontSize: {
                                                                xs: 25,
                                                                sm: 30,
                                                                md: 34,
                                                            },
                                                            fontWeight: 800,
                                                            lineHeight: 1.2,
                                                            color: NAVY,
                                                            mb: 1,
                                                        }}
                                                    >
                                                        Send an Enquiry
                                                    </Typography>
                                                    <Typography
                                                        sx={{
                                                            fontSize: 13,
                                                            lineHeight: 1.7,
                                                            color: TEXT,
                                                        }}
                                                    >
                                                        Tell us about your device. We&apos;ll take it from
                                                        there.
                                                    </Typography>
                                                </Box>
                                                {/* FORM */}
                                                <Box
                                                    component="form"
                                                    onSubmit={handleSubmit}
                                                >
                                                    {/* NAME + PHONE */}
                                                    <Box
                                                        sx={{
                                                            display: "grid",
                                                            gridTemplateColumns: {
                                                                xs: "1fr",
                                                                sm: "repeat(2, 1fr)",
                                                            },
                                                            gap: 2,
                                                            mb: 2,
                                                        }}
                                                    >
                                                        <TextField
                                                            required
                                                            fullWidth
                                                            label="Full Name"
                                                            name="name"
                                                            value={formData.name}
                                                            onChange={handleChange}
                                                            sx={inputStyle}
                                                        />
                                                        <TextField
                                                            required
                                                            fullWidth
                                                            label="Phone Number"
                                                            name="phone"
                                                            value={formData.phone}
                                                            onChange={handleChange}
                                                            sx={inputStyle}
                                                        />
                                                    </Box>
                                                    {/* EMAIL + DEVICE */}
                                                    <Box
                                                        sx={{
                                                            display: "grid",
                                                            gridTemplateColumns: {
                                                                xs: "1fr",
                                                                sm: "repeat(2, 1fr)",
                                                            },
                                                            gap: 2,
                                                            mb: 2,
                                                        }}
                                                    >
                                                        <TextField
                                                            required
                                                            fullWidth
                                                            type="email"
                                                            label="Email Address"
                                                            name="email"
                                                            value={formData.email}
                                                            onChange={handleChange}
                                                            sx={inputStyle}
                                                        />
                                                        <TextField
                                                            required
                                                            select
                                                            fullWidth
                                                            label="Device Type"
                                                            name="device"
                                                            value={formData.device}
                                                            onChange={handleChange}
                                                            sx={inputStyle}
                                                        >
                                                            {devices.map((device) => (
                                                                <MenuItem
                                                                    key={device}
                                                                    value={device}
                                                                >
                                                                    {device}
                                                                </MenuItem>
                                                            ))}
                                                        </TextField>
                                                    </Box>
                                                    {/* DEVICE DETAILS */}
                                                    <TextField
                                                        required
                                                        fullWidth
                                                        multiline
                                                        rows={5}
                                                        label="Device Details"
                                                        name="message"
                                                        value={formData.message}
                                                        onChange={handleChange}
                                                        placeholder="Example: Laptop is not powering on and the screen is damaged."
                                                        sx={{
                                                            ...inputStyle,
                                                            mb: 2.5,
                                                            "& .MuiOutlinedInput-root": {
                                                                borderRadius: "8px",
                                                                backgroundColor: WHITE,
                                                                alignItems: "flex-start",
                                                                "& fieldset": {
                                                                    borderColor: BORDER,
                                                                },
                                                                "&:hover fieldset": {
                                                                    borderColor: "#AFC0D4",
                                                                },
                                                                "&.Mui-focused fieldset": {
                                                                    borderColor: BLUE,
                                                                    borderWidth: "1px",
                                                                },
                                                            },
                                                        }}
                                                    />
                                                    {/* SUBMIT BUTTON */}
                                                    <motion.div
                                                        whileHover={{ y: -2, scale: 1.01 }}
                                                        whileTap={{ scale: 0.98 }}
                                                        transition={{ duration: 0.2 }}
                                                        style={{ display: "inline-block" }}
                                                    >
                                                        <Button
                                                            type="submit"
                                                            variant="contained"
                                                            endIcon={<ArrowForwardIcon />}
                                                            sx={{
                                                                minWidth: {
                                                                    xs: "100%",
                                                                    sm: 210,
                                                                },
                                                                height: 52,
                                                                px: 3.5,
                                                                borderRadius: "8px",
                                                                backgroundColor: BLUE,
                                                                textTransform: "none",
                                                                fontSize: 13.5,
                                                                fontWeight: 700,
                                                                boxShadow: "none",
                                                                "&:hover": {
                                                                    backgroundColor: "#0554D8",
                                                                    boxShadow: "none",
                                                                    transform: "translateY(-1px)",
                                                                },
                                                                transition: "all 0.2s ease",
                                                            }}
                                                        >
                                                            Send Enquiry
                                                        </Button>
                                                    </motion.div>
                                                    {/* FORM NOTE */}
                                                    <Typography
                                                        sx={{
                                                            mt: 2,
                                                            fontSize: 11,
                                                            lineHeight: 1.6,
                                                            color: "#7A8797",
                                                        }}
                                                    >
                                                        By submitting this form, you agree to be contacted
                                                        regarding your device enquiry.
                                                    </Typography>
                                                </Box>
                                            </>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </Box>
                        </motion.div>
                    </Box>
                </Container>
                {/* =====================================================
            BOTTOM SUPPORT LINE
        ====================================================== */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                >
                    <Box
                        sx={{
                            width: "100%",
                            borderTop: `1px solid ${BORDER}`,
                            backgroundColor: "#FAFCFF",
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
                                    minHeight: {
                                        xs: 130,
                                        md: 100,
                                    },
                                    display: "flex",
                                    flexDirection: {
                                        xs: "column",
                                        md: "row",
                                    },
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: 2,
                                    py: 2.5,
                                }}
                            >
                                {/* SUPPORT */}
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1.5,
                                    }}
                                >
                                    <SupportAgentOutlinedIcon
                                        sx={{
                                            color: BLUE,
                                            fontSize: 25,
                                        }}
                                    />
                                    <Box>
                                        <Typography
                                            sx={{
                                                fontSize: 13,
                                                fontWeight: 800,
                                                color: NAVY,
                                            }}
                                        >
                                            Need help before submitting?
                                        </Typography>
                                        <Typography
                                            sx={{
                                                fontSize: 11.5,
                                                color: TEXT,
                                            }}
                                        >
                                            Call our support team at +91 98765 43210
                                        </Typography>
                                    </Box>
                                </Box>
                                {/* TRUST */}
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.8,
                                    }}
                                >
                                    <CheckCircleIcon
                                        sx={{
                                            color: "#16A34A",
                                            fontSize: 18,
                                        }}
                                    />
                                    <Typography
                                        sx={{
                                            fontSize: 11.5,
                                            fontWeight: 600,
                                            color: TEXT,
                                        }}
                                    >
                                        Simple. Transparent. Responsible.
                                    </Typography>
                                </Box>
                            </Box>
                        </Container>
                    </Box>
                </motion.div>
            </Box>
        </ThemeProvider>
    );
};
export default Contact;