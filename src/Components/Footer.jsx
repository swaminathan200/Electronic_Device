import React from "react";
import { motion } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  ThemeProvider,
  createTheme,
  IconButton,
  Divider,
  Link,
  Avatar,
} from "@mui/material";
import {
  Phone,
  Email,
  LocationOn,
  Facebook,
  Instagram,
  Twitter,
  LinkedIn,
  YouTube,
  Recycling,
  ArrowForward,
} from "@mui/icons-material";

// ==================== ECO-LUXE THEME PALETTE ====================
const COLORS = {
  primary: "#20a653",
  emerald: "#168344",
  teal: "#0d9488",
  mint: "#83ff9c",
  paleGreen: "#e9fbea",
  footerStart: "#e7faed",
  footerMid: "#d6f5e0",
  footerEnd: "#c5f0d4",
  white: "#ffffff",
  text: "#183d26",
  muted: "#4d6b57",
  border: "rgba(22, 131, 68, 0.22)",
};

const theme = createTheme({
  palette: {
    primary: {
      main: COLORS.primary,
      light: COLORS.mint,
      dark: COLORS.emerald,
    },
    background: {
      default: COLORS.footerMid,
      paper: COLORS.white,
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

const containerStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const cardSpring = {
  hidden: { opacity: 0, y: 22, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 250, damping: 22 },
  },
};

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "What We Buy", path: "/what-we-buy" },
    { name: "Condition We Accept", path: "/condition" },
    { name: "How It Works", path: "/how-it-works" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const recyclingFocus = [
    "Laptops & Desktop Scrap",
    "Mobiles & Smart TVs",
    "Printers & Storage Drives",
    "UPS, Batteries & Cables",
    "Free Doorstep Scrap Pickup",
    "Responsible E-Waste Reuse",
  ];

  const socials = [
    { icon: <Facebook />, accent: "#20a653", label: "Facebook" },
    { icon: <Instagram />, accent: "#0d9488", label: "Instagram" },
    { icon: <Twitter />, accent: "#168344", label: "Twitter" },
    { icon: <LinkedIn />, accent: "#20a653", label: "LinkedIn" },
    { icon: <YouTube />, accent: "#d97706", label: "YouTube" },
  ];

  return (
    <ThemeProvider theme={theme}>
      <Box
        component="footer"
        sx={{
          width: "100%",
          position: "relative",
          background: `linear-gradient(180deg, ${COLORS.footerStart} 0%, ${COLORS.footerMid} 55%, ${COLORS.footerEnd} 100%)`,
          color: COLORS.text,
          borderTop: `1.5px solid ${COLORS.border}`,
          pt: { xs: 4.5, sm: 5.5, md: 6.5 },
          pb: { xs: 3, sm: 3.5, md: 4 },
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        {/* Top Animated Gradient Sweep Bar */}
        <Box
          component={motion.div}
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            backgroundSize: "200% 200%",
            backgroundImage: `linear-gradient(90deg, ${COLORS.emerald}, ${COLORS.primary}, ${COLORS.teal}, ${COLORS.mint}, ${COLORS.emerald})`,
          }}
        />

        {/* Animated Ambient Background Glow Orbs */}
        <Box
          component={motion.div}
          animate={{ x: [0, 24, 0], y: [0, -16, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          sx={{
            position: "absolute",
            width: 360,
            height: 360,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(32,166,83,0.18) 0%, transparent 70%)",
            top: -110,
            left: -90,
            pointerEvents: "none",
          }}
        />
        <Box
          component={motion.div}
          animate={{ x: [0, -24, 0], y: [0, 18, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          sx={{
            position: "absolute",
            width: 390,
            height: 390,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(13,148,136,0.16) 0%, transparent 70%)",
            bottom: -140,
            right: -80,
            pointerEvents: "none",
          }}
        />

        {/* Floating Mini Eco-Leaves */}
        {[
          { top: "16%", left: "8%", delay: 0 },
          { top: "52%", right: "6%", delay: 1.5 },
        ].map((leaf, idx) => (
          <Box
            key={idx}
            component={motion.div}
            animate={{
              y: [0, -12, 0],
              rotate: [0, 20, -12, 0],
              opacity: [0.3, 0.75, 0.3],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              delay: leaf.delay,
              ease: "easeInOut",
            }}
            sx={{
              position: "absolute",
              top: leaf.top,
              left: leaf.left,
              right: leaf.right,
              width: "14px",
              height: "9px",
              borderRadius: "14px 0 14px 0",
              backgroundColor: COLORS.primary,
              pointerEvents: "none",
            }}
          />
        ))}

        <Container
          maxWidth="xl"
          sx={{
            position: "relative",
            zIndex: 2,
            px: { xs: 2.5, sm: 4, md: 6, lg: 10 },
          }}
        >
          {/* ==================================================
              FLOATING PICKUP & CONTACT STRIP
          ================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                alignItems: { xs: "flex-start", md: "center" },
                justifyContent: "space-between",
                gap: 2.5,
                p: { xs: 2.5, sm: 3, md: 3.5 },
                mb: { xs: 4, sm: 5 },
                borderRadius: "24px",
                background:
                  "linear-gradient(125deg, #d3f4de 0%, #f5fff7 52%, #d4f3ec 100%)",
                border: `1.5px solid ${COLORS.border}`,
                boxShadow: "0 14px 34px rgba(24, 61, 38, 0.08)",
              }}
            >
              <Box>
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1,
                    px: 1.5,
                    py: 0.35,
                    borderRadius: "20px",
                    backgroundColor: COLORS.white,
                    border: `1px solid ${COLORS.border}`,
                    mb: 0.8,
                  }}
                >
                  <Box
                    component={motion.span}
                    animate={{ scale: [1, 1.45, 1], opacity: [0.55, 1, 0.55] }}
                    transition={{ duration: 1.7, repeat: Infinity }}
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      backgroundColor: COLORS.primary,
                    }}
                  />
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "1.4px",
                      color: COLORS.emerald,
                    }}
                  >
                    ECO DOORSTEP PICKUP
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    fontSize: { xs: "20px", sm: "24px" },
                    fontWeight: 700,
                    letterSpacing: "-0.4px",
                    color: COLORS.text,
                    lineHeight: 1.25,
                  }}
                >
                  Turn unused or damaged electronics into instant value.
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.5,
                  width: { xs: "100%", md: "auto" },
                }}
              >
                <Link
                  component={motion.a}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  as={RouterLink}
                  to="/contact"
                  underline="none"
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1,
                    px: 2.5,
                    py: 1.2,
                    borderRadius: "13px",
                    background: `linear-gradient(120deg, ${COLORS.emerald} 0%, ${COLORS.primary} 100%)`,
                    color: COLORS.white,
                    fontSize: "13.5px",
                    fontWeight: 600,
                    boxShadow: "0 10px 22px rgba(32, 166, 83, 0.24)",
                  }}
                >
                  Schedule Pickup
                  <ArrowForward sx={{ fontSize: 16 }} />
                </Link>

                <Link
                  component={motion.a}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  href="tel:+918122122624"
                  underline="none"
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.9,
                    px: 2.2,
                    py: 1.2,
                    borderRadius: "13px",
                    backgroundColor: COLORS.white,
                    border: `1px solid ${COLORS.border}`,
                    color: COLORS.text,
                    fontSize: "13.5px",
                    fontWeight: 500,
                  }}
                >
                  <Phone sx={{ fontSize: 16, color: COLORS.primary }} />
                  +91 81221 22624
                </Link>
              </Box>
            </Box>
          </motion.div>

          {/* ==================================================
              MAIN 4-COLUMN ANIMATED FOOTER GRID
          ================================================== */}
          <Box
            component={motion.div}
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                md: "1.85fr 1fr 1.3fr 1.4fr",
              },
              gap: { xs: 3, sm: 3.5, md: 3.5, lg: 4.5 },
              mb: { xs: 4, sm: 5 },
            }}
          >
            {/* BRAND CARD */}
            <Box
              component={motion.div}
              variants={cardSpring}
              whileHover={{ y: -5 }}
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: "22px",
                backgroundColor: COLORS.white,
                border: `1px solid ${COLORS.border}`,
                boxShadow: "0 10px 26px rgba(24, 61, 38, 0.06)",
                textAlign: { xs: "center", sm: "left" },
                transition: "box-shadow 0.25s ease, border-color 0.25s ease",
                "&:hover": {
                  borderColor: COLORS.primary,
                  boxShadow: "0 18px 36px rgba(32, 166, 83, 0.14)",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.4,
                  mb: 1.8,
                  justifyContent: { xs: "center", sm: "flex-start" },
                }}
              >
                <Avatar
                  component={motion.div}
                  whileHover={{ rotate: 180 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  sx={{
                    background: `linear-gradient(135deg, ${COLORS.emerald} 0%, ${COLORS.primary} 100%)`,
                    width: 46,
                    height: 46,
                    boxShadow: "0 8px 18px rgba(32, 166, 83, 0.24)",
                  }}
                >
                  <Recycling sx={{ fontSize: 24, color: COLORS.white }} />
                </Avatar>

                <Typography
                  sx={{
                    fontSize: { xs: "24px", sm: "27px" },
                    fontWeight: 700,
                    color: COLORS.text,
                    letterSpacing: "-0.5px",
                  }}
                >
                  Bismi
                  <Box component="span" sx={{ color: COLORS.primary }}>
                    Scrap
                  </Box>
                </Typography>
              </Box>

              <Typography
                sx={{
                  color: COLORS.muted,
                  fontSize: "13.5px",
                  fontWeight: 400,
                  lineHeight: 1.75,
                  mb: 2.2,
                }}
              >
                Responsible electronic scrap buyback and eco-friendly device
                recycling with transparent evaluation and doorstep pickup.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 0.9,
                  justifyContent: { xs: "center", sm: "flex-start" },
                }}
              >
                {socials.map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -4, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  >
                    <IconButton
                      aria-label={item.label}
                      sx={{
                        width: 37,
                        height: 37,
                        backgroundColor: COLORS.paleGreen,
                        border: `1px solid ${COLORS.border}`,
                        color: item.accent,
                        "&:hover": {
                          backgroundColor: item.accent,
                          color: COLORS.white,
                          borderColor: item.accent,
                        },
                        transition: "all 0.22s ease",
                      }}
                    >
                      {item.icon}
                    </IconButton>
                  </motion.div>
                ))}
              </Box>
            </Box>

            {/* QUICK LINKS */}
            <Box
              component={motion.div}
              variants={cardSpring}
              whileHover={{ y: -4 }}
              sx={{
                p: { xs: 2.2, sm: 2.6 },
                borderRadius: "20px",
                backgroundColor: "rgba(255, 255, 255, 0.78)",
                backdropFilter: "blur(6px)",
                border: `1px solid ${COLORS.border}`,
                textAlign: { xs: "center", sm: "left" },
                transition: "box-shadow 0.25s ease, border-color 0.25s ease",
                "&:hover": {
                  backgroundColor: COLORS.white,
                  borderColor: COLORS.primary,
                  boxShadow: "0 14px 30px rgba(32, 166, 83, 0.1)",
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: COLORS.text,
                  mb: 1.8,
                }}
              >
                Quick Links
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.15,
                  alignItems: { xs: "center", sm: "flex-start" },
                }}
              >
                {quickLinks.map((item) => (
                  <Link
                    key={item.name}
                    component={RouterLink}
                    to={item.path}
                    underline="none"
                    sx={{
                      color: COLORS.muted,
                      fontSize: "13.5px",
                      fontWeight: 500,
                      transition: "all 0.2s ease",
                      "&:hover": {
                        color: COLORS.primary,
                        pl: 0.7,
                      },
                    }}
                  >
                    {item.name}
                  </Link>
                ))}
              </Box>
            </Box>

            {/* WHAT WE RECYCLE */}
            <Box
              component={motion.div}
              variants={cardSpring}
              whileHover={{ y: -4 }}
              sx={{
                p: { xs: 2.2, sm: 2.6 },
                borderRadius: "20px",
                backgroundColor: "rgba(255, 255, 255, 0.78)",
                backdropFilter: "blur(6px)",
                border: `1px solid ${COLORS.border}`,
                textAlign: { xs: "center", sm: "left" },
                transition: "box-shadow 0.25s ease, border-color 0.25s ease",
                "&:hover": {
                  backgroundColor: COLORS.white,
                  borderColor: COLORS.teal,
                  boxShadow: "0 14px 30px rgba(13, 148, 136, 0.1)",
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: COLORS.text,
                  mb: 1.8,
                }}
              >
                What We Recycle
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.15,
                  alignItems: { xs: "center", sm: "flex-start" },
                }}
              >
                {recyclingFocus.map((item) => (
                  <Link
                    key={item}
                    component={RouterLink}
                    to="/what-we-buy"
                    underline="none"
                    sx={{
                      color: COLORS.muted,
                      fontSize: "13.5px",
                      fontWeight: 500,
                      transition: "all 0.2s ease",
                      "&:hover": {
                        color: COLORS.teal,
                        pl: 0.7,
                      },
                    }}
                  >
                    {item}
                  </Link>
                ))}
              </Box>
            </Box>

            {/* HEAD OFFICE */}
            <Box
              component={motion.div}
              variants={cardSpring}
              whileHover={{ y: -4 }}
              sx={{
                p: { xs: 2.2, sm: 2.6 },
                borderRadius: "20px",
                backgroundColor: "rgba(255, 255, 255, 0.88)",
                backdropFilter: "blur(6px)",
                border: `1px solid ${COLORS.border}`,
                textAlign: { xs: "center", sm: "left" },
                transition: "box-shadow 0.25s ease, border-color 0.25s ease",
                "&:hover": {
                  backgroundColor: COLORS.white,
                  borderColor: COLORS.emerald,
                  boxShadow: "0 14px 30px rgba(22, 131, 68, 0.12)",
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: COLORS.text,
                  mb: 1.8,
                }}
              >
                Head Office
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1.2,
                    justifyContent: { xs: "center", sm: "flex-start" },
                  }}
                >
                  <Box
                    component={motion.div}
                    whileHover={{ scale: 1.12, rotate: 6 }}
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "9px",
                      backgroundColor: COLORS.paleGreen,
                      border: `1px solid ${COLORS.border}`,
                      color: COLORS.primary,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <LocationOn sx={{ fontSize: 18 }} />
                  </Box>
                  <Typography
                    sx={{
                      color: COLORS.muted,
                      fontSize: "13px",
                      fontWeight: 400,
                      lineHeight: 1.6,
                      textAlign: "left",
                    }}
                  >
                    No.5 JK Garden Keenikarai, Mayiladuthurai, Tamil Nadu
                    609001
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.2,
                    justifyContent: { xs: "center", sm: "flex-start" },
                  }}
                >
                  <Box
                    component={motion.div}
                    whileHover={{ scale: 1.12, rotate: -6 }}
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "9px",
                      backgroundColor: COLORS.paleGreen,
                      border: `1px solid ${COLORS.border}`,
                      color: COLORS.teal,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Phone sx={{ fontSize: 18 }} />
                  </Box>
                  <Typography
                    sx={{
                      color: COLORS.text,
                      fontSize: "13.5px",
                      fontWeight: 500,
                    }}
                  >
                    +91 81221 22624
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.2,
                    justifyContent: { xs: "center", sm: "flex-start" },
                    minWidth: 0,
                  }}
                >
                  <Box
                    component={motion.div}
                    whileHover={{ scale: 1.12, rotate: 6 }}
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "9px",
                      backgroundColor: COLORS.paleGreen,
                      border: `1px solid ${COLORS.border}`,
                      color: "#d97706",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Email sx={{ fontSize: 18 }} />
                  </Box>
                  <Typography
                    sx={{
                      color: COLORS.text,
                      fontSize: "13.5px",
                      fontWeight: 500,
                      overflowWrap: "anywhere",
                    }}
                  >
                    Bismiscrapmyd@gmail.com
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ borderColor: COLORS.border, mb: 2.5 }} />

          {/* ==================================================
              BOTTOM BAR
          ================================================== */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: { xs: "center", sm: "space-between" },
              alignItems: "center",
              gap: 2,
              textAlign: { xs: "center", sm: "left" },
            }}
          >
            <Typography
              sx={{
                color: COLORS.muted,
                fontSize: "12.5px",
                fontWeight: 400,
              }}
            >
              © {new Date().getFullYear()} BismiScrap. All rights reserved.
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: { xs: 2, sm: 3, md: 4 },
              }}
            >
              {["Privacy Policy", "Terms of Service", "Refund Policy"].map(
                (item) => (
                  <Link
                    key={item}
                    href="#"
                    underline="none"
                    sx={{
                      color: COLORS.muted,
                      fontSize: "12.5px",
                      fontWeight: 500,
                      transition: "color 0.2s ease",
                      "&:hover": {
                        color: COLORS.primary,
                      },
                    }}
                  >
                    {item}
                  </Link>
                )
              )}
            </Box>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default Footer;