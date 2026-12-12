import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Box,
  Container,
  Typography,
  Button,
  ThemeProvider,
  createTheme,
} from "@mui/material";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import RecyclingIcon from "@mui/icons-material/Recycling";
import HandshakeIcon from "@mui/icons-material/Handshake";
import DevicesIcon from "@mui/icons-material/Devices";
import SecurityIcon from "@mui/icons-material/Security";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";

// ==================== THEME COLORS ====================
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
  border: "rgba(32, 166, 83, 0.18)",
};

const theme = createTheme({
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Poppins", "Roboto", sans-serif',
  },
  palette: {
    primary: { main: COLORS.primary },
  },
});

// ==================== ANIMATIONS ====================
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardSpring = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 250, damping: 22 },
  },
};

// ==================== DATA ====================
const pillarTabs = [
  {
    key: "mission",
    label: "Our Mission",
    heading: "Making E-Waste Recycling Effortless & Transparent",
    body: "We simplify how households and offices sell damaged, broken, or outdated electronics—offering fair on-spot valuation and doorstep pickup with zero hassle.",
    highlight: "Simple & Transparent Buyback",
    accent: "#20a653",
  },
  {
    key: "vision",
    label: "Our Vision",
    heading: "A Cleaner Future With Zero Landfill E-Waste",
    body: "Every discarded laptop, phone, and circuit board holds recoverable value. Our vision is to keep toxic electronic scrap out of landfills through responsible recovery.",
    highlight: "100% Eco-Responsible Recovery",
    accent: "#0d9488",
  },
  {
    key: "values",
    label: "Our Values",
    heading: "Built on Trust, Data Safety & Fair Pricing",
    body: "From secure storage handling to honest device grading, we treat every customer and every device with complete transparency and care.",
    highlight: "Trust, Safety & Fairness",
    accent: "#d97706",
  },
];

const bentoStats = [
  {
    icon: <LocalShippingIcon />,
    title: "Doorstep Pickup",
    subtitle: "Direct home & office collection",
    bg: "#eafaf0",
    accent: "#20a653",
  },
  {
    icon: <VerifiedUserIcon />,
    title: "Trusted Process",
    subtitle: "Clear, honest device grading",
    bg: "#e6f8f6",
    accent: "#0d9488",
  },
  {
    icon: <HandshakeIcon />,
    title: "Fair Experience",
    subtitle: "Instant quote & quick payout",
    bg: "#fef7e6",
    accent: "#d97706",
  },
  {
    icon: <RecyclingIcon />,
    title: "Responsible Reuse",
    subtitle: "Giving tech a second life",
    bg: "#f3edff",
    accent: "#7c3aed",
  },
];

const services = [
  {
    tag: "PHYSICAL & SCREEN",
    icon: <DevicesIcon />,
    title: "Damaged Devices",
    text: "We accept electronic devices with physical damage, broken screens, damaged ports, and other external issues.",
    accent: "#20a653",
    softBg: "#eafaf0",
    gradient: "linear-gradient(135deg, #20a653 0%, #34d399 100%)",
  },
  {
    tag: "DEAD OR FAULTY",
    icon: <SecurityIcon />,
    title: "Non-Working Devices",
    text: "Devices that do not power on, have motherboard or hardware faults, or are completely non-functional can be evaluated.",
    accent: "#0d9488",
    softBg: "#e6f8f6",
    gradient: "linear-gradient(135deg, #0d9488 0%, #2dd4bf 100%)",
  },
  {
    tag: "LEGACY & SCRAP",
    icon: <RecyclingIcon />,
    title: "Old Electronics",
    text: "We accept old, vintage, and outdated electronic devices that are sitting unused at your home or workplace.",
    accent: "#d97706",
    softBg: "#fef7e6",
    gradient: "linear-gradient(135deg, #d97706 0%, #fbbf24 100%)",
  },
];

// ==================== COMPONENT ====================
const About = () => {
  const [activePillar, setActivePillar] = useState(pillarTabs[0]);
  const navigate = useNavigate();

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: "100%",
          backgroundColor: COLORS.white,
          overflow: "hidden",
        }}
      >
        {/* =====================================================
            1. MODERN BENTO HERO SECTION
        ===================================================== */}
        <Box
          sx={{
            width: "100%",
            position: "relative",
            background:
              "linear-gradient(135deg, #f4fcf6 0%, #e6f9eb 52%, #ddf6ee 100%)",
            borderBottom: `1px solid ${COLORS.border}`,
            py: { xs: 5, sm: 6.5, md: 8 },
          }}
        >
          {/* Subtle Dot Pattern */}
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

          <Container
            maxWidth="xl"
            sx={{
              position: "relative",
              zIndex: 2,
              px: { xs: 2.5, sm: 4, md: 6, lg: 10 },
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", lg: "1.1fr 0.9fr" },
                gap: { xs: 4, md: 5 },
                alignItems: "center",
              }}
            >
              {/* LEFT BRAND STORY */}
              <Box
                component={motion.div}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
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
                    transition={{ duration: 1.8, repeat: Infinity }}
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      backgroundColor: COLORS.primary,
                    }}
                  />
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "1.8px",
                      color: COLORS.emerald,
                    }}
                  >
                    ABOUT BISMISCRAP
                  </Typography>
                </Box>

                <Typography
                  component="h1"
                  sx={{
                    fontSize: { xs: "34px", sm: "44px", md: "54px" },
                    lineHeight: 1.1,
                    fontWeight: 700,
                    letterSpacing: "-1px",
                    color: COLORS.text,
                    mb: 2,
                  }}
                >
                  Giving Old Devices a{" "}
                  <Box
                    component="span"
                    sx={{
                      background: `linear-gradient(120deg, ${COLORS.primary}, ${COLORS.teal})`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    New Purpose
                  </Box>
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: "15px", sm: "16.5px", md: "17.5px" },
                    fontWeight: 400,
                    lineHeight: 1.75,
                    color: COLORS.muted,
                    maxWidth: "580px",
                    mb: 3,
                  }}
                >
                  We buy damaged, non-working, and old electronic devices and
                  help them find a better purpose through responsible reuse and
                  eco-certified recycling.
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
                  <Button
                    component={motion.button}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    variant="contained"
                    endIcon={<ArrowForwardIcon />}
                    onClick={() => navigate("/contact")}
                    sx={{
                      px: 3,
                      py: 1.25,
                      borderRadius: "12px",
                      backgroundColor: COLORS.primary,
                      color: COLORS.white,
                      fontWeight: 600,
                      textTransform: "none",
                      fontSize: "14.5px",
                      boxShadow: "0 8px 20px rgba(32, 166, 83, 0.22)",
                      "&:hover": {
                        backgroundColor: COLORS.emerald,
                        boxShadow: "0 12px 24px rgba(22, 131, 68, 0.28)",
                      },
                    }}
                  >
                    Schedule Pickup
                  </Button>

                  <Button
                    component={motion.button}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    variant="outlined"
                    onClick={() => navigate("/what-we-buy")}
                    sx={{
                      px: 3,
                      py: 1.25,
                      borderRadius: "12px",
                      borderColor: COLORS.border,
                      backgroundColor: COLORS.white,
                      color: COLORS.text,
                      fontWeight: 600,
                      textTransform: "none",
                      fontSize: "14.5px",
                      "&:hover": {
                        borderColor: COLORS.primary,
                        backgroundColor: COLORS.paleGreen,
                      },
                    }}
                  >
                    Explore What We Buy
                  </Button>
                </Box>
              </Box>

              {/* RIGHT 2x2 BENTO ECOSYSTEM CARDS */}
              <Box
                component={motion.div}
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                  gap: 2,
                }}
              >
                {bentoStats.map((item) => (
                  <Box
                    component={motion.div}
                    key={item.title}
                    variants={cardSpring}
                    whileHover={{ y: -5 }}
                    sx={{
                      p: 2.6,
                      borderRadius: "20px",
                      backgroundColor: "rgba(255, 255, 255, 0.92)",
                      backdropFilter: "blur(8px)",
                      border: `1px solid ${COLORS.border}`,
                      boxShadow: "0 10px 28px rgba(24, 61, 38, 0.05)",
                      transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                      "&:hover": {
                        borderColor: item.accent,
                        boxShadow: `0 16px 34px ${item.accent}1E`,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: "14px",
                        backgroundColor: item.bg,
                        color: item.accent,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 1.8,
                        "& svg": { fontSize: 24 },
                      }}
                    >
                      {item.icon}
                    </Box>

                    <Typography
                      sx={{
                        fontSize: "16.5px",
                        fontWeight: 600,
                        color: COLORS.text,
                        mb: 0.4,
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: "13.5px",
                        fontWeight: 400,
                        color: COLORS.muted,
                        lineHeight: 1.5,
                      }}
                    >
                      {item.subtitle}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Container>
        </Box>

        {/* =====================================================
            2. WHO WE ARE — INTERACTIVE PILLAR TABS
        ===================================================== */}
        <Box
          sx={{
            width: "100%",
            py: { xs: 5.5, sm: 7, md: 8.5 },
            backgroundColor: COLORS.white,
          }}
        >
          <Container
            maxWidth="lg"
            sx={{ px: { xs: 2.5, sm: 4, md: 6 } }}
          >
            <Box
              component={motion.div}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              sx={{ textAlign: "center", mb: { xs: 3.5, md: 4.5 } }}
            >
              <Typography
                sx={{
                  fontSize: "12.5px",
                  fontWeight: 600,
                  color: COLORS.primary,
                  letterSpacing: "1.8px",
                  mb: 1,
                }}
              >
                WHO WE ARE
              </Typography>

              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: "28px", sm: "36px", md: "42px" },
                  lineHeight: 1.16,
                  fontWeight: 700,
                  letterSpacing: "-0.6px",
                  color: COLORS.text,
                  maxWidth: "680px",
                  mx: "auto",
                  mb: 1.5,
                }}
              >
                A Simple Way to Give Electronics a Second Chance
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: "14.5px", sm: "16px" },
                  fontWeight: 400,
                  lineHeight: 1.75,
                  color: COLORS.muted,
                  maxWidth: "640px",
                  mx: "auto",
                }}
              >
                We make it easier for people to sell their unwanted electronic
                devices—even when those devices are damaged, old, or no longer
                working.
              </Typography>
            </Box>

            {/* INTERACTIVE PILL SWITCHER */}
            <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
              <Box
                sx={{
                  display: "inline-flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: 0.8,
                  p: 0.7,
                  borderRadius: "16px",
                  backgroundColor: COLORS.surface,
                  border: `1px solid ${COLORS.border}`,
                }}
              >
                {pillarTabs.map((tab) => {
                  const isActive = activePillar.key === tab.key;
                  return (
                    <Box
                      key={tab.key}
                      onClick={() => setActivePillar(tab)}
                      sx={{
                        position: "relative",
                        px: { xs: 2, sm: 3 },
                        py: 1,
                        borderRadius: "12px",
                        cursor: "pointer",
                        userSelect: "none",
                      }}
                    >
                      {isActive && (
                        <Box
                          component={motion.div}
                          layoutId="aboutPillarTab"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 30,
                          }}
                          sx={{
                            position: "absolute",
                            inset: 0,
                            borderRadius: "12px",
                            backgroundColor: tab.accent,
                            zIndex: 0,
                          }}
                        />
                      )}
                      <Typography
                        sx={{
                          position: "relative",
                          zIndex: 1,
                          fontSize: { xs: "13px", sm: "14px" },
                          fontWeight: 600,
                          color: isActive ? COLORS.white : COLORS.text,
                          transition: "color 0.2s ease",
                        }}
                      >
                        {tab.label}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </Box>

            {/* ANIMATED ACTIVE PILLAR CARD */}
            <AnimatePresence mode="wait">
              <Box
                key={activePillar.key}
                component={motion.div}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
                sx={{
                  borderRadius: "24px",
                  background:
                    "linear-gradient(135deg, #f6fcf8 0%, #eafaf0 100%)",
                  border: `1.5px solid ${COLORS.border}`,
                  borderLeft: `5px solid ${activePillar.accent}`,
                  p: { xs: 3, sm: 4, md: 4.5 },
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  alignItems: { xs: "flex-start", md: "center" },
                  justifyContent: "space-between",
                  gap: 3,
                }}
              >
                <Box sx={{ maxWidth: "660px" }}>
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "1.4px",
                      color: activePillar.accent,
                      textTransform: "uppercase",
                      mb: 0.8,
                    }}
                  >
                    {activePillar.label}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: { xs: "20px", sm: "24px" },
                      fontWeight: 600,
                      color: COLORS.text,
                      mb: 1,
                    }}
                  >
                    {activePillar.heading}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: { xs: "14px", sm: "15.5px" },
                      fontWeight: 400,
                      lineHeight: 1.75,
                      color: COLORS.muted,
                    }}
                  >
                    {activePillar.body}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    px: 2.5,
                    py: 1.5,
                    borderRadius: "14px",
                    backgroundColor: COLORS.white,
                    border: `1px solid ${COLORS.border}`,
                    flexShrink: 0,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "13.5px",
                      fontWeight: 600,
                      color: activePillar.accent,
                    }}
                  >
                    {activePillar.highlight}
                  </Typography>
                </Box>
              </Box>
            </AnimatePresence>
          </Container>
        </Box>

       </Box>
    </ThemeProvider>
  );
};

export default About;