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

// ==================== ECO-LUXE THEME COLORS ====================
const COLORS = {
  primary: "#20a653",
  emerald: "#168344",
  teal: "#0d9488",
  mint: "#83ff9c",
  paleGreen: "#e9fbea",
  surface: "#f6fcf8",
  white: "#ffffff",
  text: "#183d26",
  muted: "#55705e",
  border: "rgba(32, 166, 83, 0.2)",
};

const theme = createTheme({
  palette: {
    primary: {
      main: COLORS.primary,
      dark: COLORS.emerald,
    },
    text: {
      primary: COLORS.text,
      secondary: COLORS.muted,
    },
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Poppins", "Roboto", sans-serif',
  },
});

const contactDetails = [
  {
    label: "PHONE",
    value: "+91 81221 22624",
    icon: <PhoneOutlinedIcon sx={{ fontSize: 22 }} />,
    accent: "#20a653",
    softBg: "#eafaf0",
  },
  {
    label: "EMAIL",
    value: "Bismiscrapmyd@gmail.com",
    icon: <EmailOutlinedIcon sx={{ fontSize: 22 }} />,
    accent: "#0d9488",
    softBg: "#e6f8f6",
  },
  {
    label: "LOCATION",
    value: "No.5 JK Garden Keenikarai, Mayiladuthurai, Tamil Nadu 609001",
    icon: <LocationOnOutlinedIcon sx={{ fontSize: 22 }} />,
    accent: "#d97706",
    softBg: "#fef7e6",
  },
  {
    label: "WORKING HOURS",
    value: "Monday - Saturday, 9AM - 7PM",
    icon: <AccessTimeOutlinedIcon sx={{ fontSize: 22 }} />,
    accent: "#7c3aed",
    softBg: "#f3edff",
  },
];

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
    "LED / Smart TV",
    "Printer",
    "Hard Disk / SSD",
    "UPS & Batteries",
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
      borderRadius: "12px",
      backgroundColor: COLORS.white,
      minHeight: 52,
      transition: "all 0.2s ease",
      "& fieldset": {
        borderColor: COLORS.border,
      },
      "&:hover fieldset": {
        borderColor: COLORS.primary,
      },
      "&.Mui-focused fieldset": {
        borderColor: COLORS.primary,
        borderWidth: "1.5px",
      },
    },
    "& .MuiInputLabel-root": {
      color: COLORS.muted,
      fontSize: 13.5,
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: COLORS.emerald,
    },
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: "100%",
          minHeight: "100vh",
          backgroundColor: COLORS.white,
          color: COLORS.text,
          overflow: "hidden",
        }}
      >
        {/* =====================================================
            TOP HERO INTRODUCTION
        ====================================================== */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          sx={{
            width: "100%",
            position: "relative",
            overflow: "hidden",
            background:
              "linear-gradient(130deg, #f3fcf5 0%, #e4f9e9 52%, #dcf6ed 100%)",
            borderBottom: `1px solid ${COLORS.border}`,
          }}
        >
          {/* Subtle Architectural Dot Grid */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "radial-gradient(rgba(32, 166, 83, 0.16) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              opacity: 0.55,
              pointerEvents: "none",
            }}
          />

          {/* Ambient Floating Glow Orb */}
          <Box
            component={motion.div}
            animate={{ scale: [1, 1.1, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            sx={{
              position: "absolute",
              width: { xs: 220, md: 380 },
              height: { xs: 220, md: 380 },
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(32,166,83,0.18) 0%, transparent 70%)",
              top: -120,
              right: -80,
              pointerEvents: "none",
            }}
          />

          <Container
            maxWidth="xl"
            sx={{
              position: "relative",
              zIndex: 2,
              px: { xs: 2.5, sm: 4, md: 6, lg: 10 },
            }}
          >
            <Box sx={{ py: { xs: 5, sm: 6, md: 7 } }}>
              {/* Pill Label */}
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  px: 2,
                  py: 0.5,
                  borderRadius: "30px",
                  backgroundColor: COLORS.white,
                  border: `1px solid ${COLORS.border}`,
                  mb: 2,
                }}
              >
                <Box
                  component={motion.span}
                  animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    backgroundColor: COLORS.primary,
                  }}
                />
                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: COLORS.emerald,
                    letterSpacing: "1.8px",
                  }}
                >
                  CONTACT BISMISCRAP
                </Typography>
              </Box>

              {/* Heading + Description */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1.3fr 0.7fr" },
                  gap: { xs: 2.5, md: 5 },
                  alignItems: "end",
                }}
              >
                <Typography
                  component="h1"
                  sx={{
                    fontSize: { xs: "34px", sm: "44px", md: "54px", lg: "60px" },
                    lineHeight: 1.08,
                    fontWeight: 700,
                    letterSpacing: "-1.2px",
                    color: COLORS.text,
                    maxWidth: "780px",
                  }}
                >
                  Let&apos;s talk about your{" "}
                  <Box
                    component="span"
                    sx={{
                      background: `linear-gradient(120deg, ${COLORS.primary}, ${COLORS.teal})`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    device.
                  </Box>
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: 14.5, md: 16 },
                    fontWeight: 400,
                    lineHeight: 1.75,
                    color: COLORS.muted,
                    maxWidth: "420px",
                    pb: 0.5,
                  }}
                >
                  Have a damaged, non-working or old electronic device? Send us
                  the details and our team will arrange a quick evaluation and
                  pickup.
                </Typography>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* =====================================================
            MAIN CONTACT AREA
        ====================================================== */}
        <Container
          maxWidth="xl"
          sx={{
            px: { xs: 2.5, sm: 4, md: 6, lg: 10 },
            py: { xs: 5, sm: 6, md: 7.5 },
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "0.8fr 1.2fr" },
              gap: { xs: 4, md: 5, lg: 6 },
              alignItems: "start",
            }}
          >
            {/* =================================================
                LEFT INFORMATION CARDS
            ================================================== */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: 20,
                    fontWeight: 600,
                    color: COLORS.text,
                    mb: 0.8,
                  }}
                >
                  Get in touch
                </Typography>
                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 400,
                    lineHeight: 1.7,
                    color: COLORS.muted,
                    maxWidth: "430px",
                    mb: 3,
                  }}
                >
                  We keep the process simple. Share your device information with
                  us and our team will get in touch with you.
                </Typography>

                {/* CONTACT CARDS */}
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1.6 }}>
                  {contactDetails.map((item) => (
                    <Box
                      component={motion.div}
                      key={item.label}
                      whileHover={{ x: 4, y: -2 }}
                      transition={{ duration: 0.2 }}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        p: 2,
                        borderRadius: "16px",
                        backgroundColor: COLORS.surface,
                        border: `1px solid ${COLORS.border}`,
                        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                        "&:hover": {
                          borderColor: item.accent,
                          backgroundColor: COLORS.white,
                          boxShadow: `0 10px 24px ${item.accent}16`,
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 46,
                          height: 46,
                          borderRadius: "13px",
                          backgroundColor: item.softBg,
                          color: item.accent,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {item.icon}
                      </Box>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          sx={{
                            fontSize: 11,
                            fontWeight: 600,
                            letterSpacing: "1px",
                            color: item.accent,
                            mb: 0.3,
                          }}
                        >
                          {item.label}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: 14,
                            fontWeight: 500,
                            color: COLORS.text,
                            wordBreak: "break-word",
                          }}
                        >
                          {item.value}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>

                {/* ECO TRUST CARD */}
                <Box
                  component={motion.div}
                  whileHover={{ y: -3 }}
                  sx={{
                    mt: 2.5,
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1.6,
                    p: 2.2,
                    borderRadius: "16px",
                    background:
                      "linear-gradient(135deg, #e9fbea 0%, #e4f8f3 100%)",
                    border: `1px solid ${COLORS.border}`,
                    borderLeft: `4px solid ${COLORS.primary}`,
                  }}
                >
                  <RecyclingOutlinedIcon
                    sx={{
                      color: COLORS.primary,
                      fontSize: 24,
                      mt: 0.2,
                    }}
                  />
                  <Box>
                    <Typography
                      sx={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: COLORS.text,
                        mb: 0.4,
                      }}
                    >
                      Responsible Device Buyback
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 400,
                        lineHeight: 1.6,
                        color: COLORS.muted,
                      }}
                    >
                      We help unwanted electronics move toward responsible reuse
                      and eco-safe recycling.
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </motion.div>

            {/* =================================================
                RIGHT FORM CARD
            ================================================== */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <Box
                sx={{
                  borderRadius: "24px",
                  border: `1.5px solid ${COLORS.border}`,
                  backgroundColor: COLORS.white,
                  boxShadow: "0 16px 42px rgba(24, 61, 38, 0.06)",
                  overflow: "hidden",
                }}
              >
                {/* Top Gradient Accent Bar */}
                <Box
                  sx={{
                    height: "4px",
                    width: "100%",
                    background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.teal}, ${COLORS.mint})`,
                  }}
                />

                <Box sx={{ p: { xs: 2.5, sm: 3.5, md: 4.5 } }}>
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      /* ================= SUCCESS ================= */
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                      >
                        <Box
                          sx={{
                            minHeight: 450,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            textAlign: "center",
                            px: 2,
                          }}
                        >
                          <Box
                            component={motion.div}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                              type: "spring",
                              stiffness: 260,
                              damping: 18,
                            }}
                            sx={{
                              width: 82,
                              height: 82,
                              borderRadius: "50%",
                              backgroundColor: COLORS.paleGreen,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              mb: 2.5,
                            }}
                          >
                            <CheckCircleIcon
                              sx={{ fontSize: 48, color: COLORS.primary }}
                            />
                          </Box>

                          <Typography
                            sx={{
                              fontSize: { xs: 24, sm: 28 },
                              fontWeight: 700,
                              color: COLORS.text,
                              mb: 1,
                            }}
                          >
                            Enquiry Received
                          </Typography>

                          <Typography
                            sx={{
                              maxWidth: 440,
                              fontSize: 14.5,
                              fontWeight: 400,
                              lineHeight: 1.75,
                              color: COLORS.muted,
                            }}
                          >
                            Thank you for contacting BismiScrap. Our team will
                            review your device details and get back to you
                            shortly.
                          </Typography>
                        </Box>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4 }}
                      >
                        {/* FORM HEADER */}
                        <Box sx={{ mb: 3 }}>
                          <Typography
                            sx={{
                              fontSize: { xs: 24, sm: 28, md: 32 },
                              fontWeight: 700,
                              lineHeight: 1.2,
                              color: COLORS.text,
                              mb: 0.8,
                            }}
                          >
                            Send an Enquiry
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: 14,
                              fontWeight: 400,
                              lineHeight: 1.65,
                              color: COLORS.muted,
                            }}
                          >
                            Tell us about your device. We&apos;ll take it from
                            there.
                          </Typography>
                        </Box>

                        {/* FORM */}
                        <Box component="form" onSubmit={handleSubmit}>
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
                                <MenuItem key={device} value={device}>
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
                            rows={4}
                            label="Device Details"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Example: Laptop is not powering on and the screen is damaged."
                            sx={{
                              ...inputStyle,
                              mb: 2.5,
                              "& .MuiOutlinedInput-root": {
                                borderRadius: "12px",
                                backgroundColor: COLORS.white,
                                alignItems: "flex-start",
                                "& fieldset": {
                                  borderColor: COLORS.border,
                                },
                                "&:hover fieldset": {
                                  borderColor: COLORS.primary,
                                },
                                "&.Mui-focused fieldset": {
                                  borderColor: COLORS.primary,
                                  borderWidth: "1.5px",
                                },
                              },
                            }}
                          />

                          {/* SUBMIT BUTTON */}
                          <motion.div
                            whileHover={{ y: -2, scale: 1.01 }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            style={{ display: "inline-block", width: "100%" }}
                          >
                            <Button
                              type="submit"
                              variant="contained"
                              endIcon={<ArrowForwardIcon />}
                              sx={{
                                width: { xs: "100%", sm: "auto" },
                                minWidth: { sm: 220 },
                                height: 52,
                                px: 3.5,
                                borderRadius: "12px",
                                background: `linear-gradient(120deg, ${COLORS.emerald} 0%, ${COLORS.primary} 100%)`,
                                color: COLORS.white,
                                textTransform: "none",
                                fontSize: 14.5,
                                fontWeight: 600,
                                boxShadow:
                                  "0 10px 24px rgba(32, 166, 83, 0.22)",
                                "&:hover": {
                                  background: `linear-gradient(120deg, ${COLORS.primary} 0%, ${COLORS.teal} 100%)`,
                                  boxShadow:
                                    "0 14px 28px rgba(32, 166, 83, 0.28)",
                                },
                              }}
                            >
                              Send Enquiry
                            </Button>
                          </motion.div>

                          {/* FORM NOTE */}
                          <Typography
                            sx={{
                              mt: 2,
                              fontSize: 12,
                              fontWeight: 400,
                              lineHeight: 1.6,
                              color: COLORS.muted,
                            }}
                          >
                            By submitting this form, you agree to be contacted
                            regarding your device enquiry.
                          </Typography>
                        </Box>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Box>
              </Box>
            </motion.div>
          </Box>
        </Container>

        {/* =====================================================
            BOTTOM SUPPORT BAR
        ====================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Box
            sx={{
              width: "100%",
              borderTop: `1px solid ${COLORS.border}`,
              backgroundColor: COLORS.surface,
            }}
          >
            <Container
              maxWidth="xl"
              sx={{ px: { xs: 2.5, sm: 4, md: 6, lg: 10 } }}
            >
              <Box
                sx={{
                  minHeight: { xs: 120, md: 95 },
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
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
                    gap: 1.6,
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: "12px",
                      backgroundColor: COLORS.paleGreen,
                      color: COLORS.primary,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <SupportAgentOutlinedIcon sx={{ fontSize: 24 }} />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: 14.5,
                        fontWeight: 600,
                        color: COLORS.text,
                      }}
                    >
                      Need help before submitting?
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 400,
                        color: COLORS.muted,
                      }}
                    >
                      Call our support team at +91 81221 22624
                    </Typography>
                  </Box>
                </Box>

                {/* TRUST */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    px: 2,
                    py: 0.8,
                    borderRadius: "30px",
                    backgroundColor: COLORS.white,
                    border: `1px solid ${COLORS.border}`,
                  }}
                >
                  <CheckCircleIcon
                    sx={{ color: COLORS.primary, fontSize: 19 }}
                  />
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: COLORS.text,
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