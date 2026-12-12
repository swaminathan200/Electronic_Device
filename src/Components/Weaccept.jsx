import React from "react";
import { motion } from "framer-motion";
import {
  Box,
  Typography,
  Button,
  Stack,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import SpaIcon from "@mui/icons-material/Spa";
import RecyclingIcon from "@mui/icons-material/Recycling";
import EcoIcon from "@mui/icons-material/EnergySavingsLeaf";
import PublicIcon from "@mui/icons-material/Public";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import GroupsIcon from "@mui/icons-material/Groups";
import SecurityIcon from "@mui/icons-material/Security";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import { useNavigate } from "react-router-dom";

// ==================== THEME COLORS ====================
const COLORS = {
  primary: "#20a653",
  green: "#168344",
  teal: "#0d9488",
  lightGreen: "#83ff9c",
  paleGreen: "#e9fbea",
  background: "#f5fff6",
  white: "#ffffff",
  text: "#245b39",
  muted: "#577560",
  border: "#cbead1",
};

// ==================== ANIMATIONS ====================
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -45 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 45 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const cardMotion = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const featureContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.2 },
  },
};

const featureItem = {
  hidden: { opacity: 0, y: 18, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

// ==================== DATA WITH REAL SCRAP IMAGES ====================
const conditions = [
  {
    title: "Physical Damage",
    description: "Dents, cracks, broken casing & chassis damage.",
    image: "/images/condition/no.1.webp",
  },
  {
    title: "Broken Screen",
    description: "Shattered display glass, cracked LCD & dead lines.",
    image: "/images/condition/no.2.webp",
  },
  {
    title: "Water Damaged",
    description: "Liquid log, corrosion, moisture & spilled devices.",
    image: "/images/condition/no.3.webp",
  },
  {
    title: "Not Powering On",
    description: "Dead devices, completely unresponsive, no power.",
    image: "/images/condition/no.4.webp",
  },
  {
    title: "Battery Issues",
    description: "Swollen, bulging, dead or degraded battery packs.",
    image: "/images/condition/no.5.webp",
  },
  {
    title: "Storage Failure",
    description: "Failed mechanical HDDs, corrupted SSDs & data loss.",
    image: "/images/condition/no.6.webp",
  },
  {
    title: "Charging Issues",
    description: "Damaged charging ports, broken connectors & faulty cables.",
    image: "/images/condition/no.7.webp",
  },
  {
    title: "Missing Parts",
    description: "Missing keyboard keys, missing panels, battery or RAM.",
    image: "/images/condition/no.8.webp",
  },
  {
    title: "Completely Dead / Scrap",
    description: "Severe damage, broken circuit boards & salvage scrap.",
    image: "/images/condition/no.9.webp",
  },
  {
    title: "Old / Outdated",
    description: "Obsolete, legacy, vintage computer hardware & CRT setups.",
    image: "/images/condition/no.10.webp",
  },
];

const trustItems = [
  {
    icon: <VerifiedUserIcon />,
    title: "Trusted Process",
    description: "Fair and transparent evaluation.",
  },
  {
    icon: <GroupsIcon />,
    title: "Thousands of Happy Customers",
    description: "Giving devices a second life.",
  },
  {
    icon: <PublicIcon />,
    title: "Better for the Planet",
    description: "Together we can reduce e-waste.",
  },
];

const heroFeatures = [
  {
    label: "Safe & Secure",
    icon: <SecurityIcon />,
    bg: "#e6f9ea",
    border: "#bce7c5",
    iconBg: "#20a653",
  },
  {
    label: "Eco-Friendly",
    icon: <EcoIcon />,
    bg: "#e2f8f3",
    border: "#b5e6dc",
    iconBg: "#0d9488",
  },
  {
    label: "Give Devices a Second Life",
    icon: <AutorenewIcon />,
    bg: "#edfce6",
    border: "#c5eab5",
    iconBg: "#168344",
  },
];

// ==================== MAIN COMPONENT ====================
const Weaccept= () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box sx={{ width: "100%", overflow: "hidden", backgroundColor: COLORS.white }}>
      {/* =====================================================
          HERO SECTION
      ===================================================== */}
      <Box
        sx={{
          width: "100%",
          minHeight: { xs: "auto", sm: "380px", md: "370px", lg: "390px" },
          overflow: "hidden",
          position: "relative",
          background:
            "linear-gradient(120deg, #f3fff5 0%, #e4f9e8 48%, #d2f5da 100%)",
        }}
      >
        {/* ANIMATED BACKGROUND ORB 1 */}
        <Box
          component={motion.div}
          animate={{ x: [0, 22, 0], y: [0, -16, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          sx={{
            position: "absolute",
            width: { xs: 180, sm: 280, md: 360 },
            height: { xs: 180, sm: 280, md: 360 },
            borderRadius: "50%",
            background: "rgba(32, 166, 83, 0.12)",
            left: { xs: -100, sm: -110, md: -130 },
            bottom: { xs: -100, sm: -140, md: -190 },
          }}
        />

        {/* ANIMATED BACKGROUND ORB 2 */}
        <Box
          component={motion.div}
          animate={{ x: [0, -25, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          sx={{
            position: "absolute",
            width: { xs: 220, sm: 360, md: 480 },
            height: { xs: 220, sm: 360, md: 480 },
            borderRadius: "50%",
            background: "rgba(131, 255, 156, 0.24)",
            right: { xs: -130, sm: -120, md: -100 },
            top: { xs: -160, sm: -220, md: -280 },
          }}
        />

        {/* FLOATING ECO LEAF PARTICLES */}
        {[
          { top: "18%", left: "46%", delay: 0 },
          { top: "72%", left: "52%", delay: 1.4 },
          { top: "24%", right: "8%", delay: 0.8 },
        ].map((leaf, i) => (
          <Box
            key={i}
            component={motion.div}
            animate={{
              y: [0, -14, 0],
              rotate: [0, 25, -10, 0],
              opacity: [0.45, 0.9, 0.45],
            }}
            transition={{
              duration: 5,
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

        {/* HERO MAIN CONTENT */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            mx: "auto",
            minHeight: { xs: "auto", sm: "380px", md: "370px", lg: "390px" },
            px: { xs: 2.5, sm: 5, md: 6, lg: 10 },
            py: { xs: 4.5, sm: 6, md: 5, lg: 5.5 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 3, sm: 4 },
            boxSizing: "border-box",
          }}
        >
          {/* LEFT HERO CONTENT */}
          <Box
            component={motion.div}
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            sx={{
              width: { xs: "100%", md: "54%" },
              textAlign: "left",
              position: "relative",
              zIndex: 4,
            }}
          >
            <Box
              component={motion.div}
              variants={fadeUp}
              sx={{
                display: "inline-block",
                px: 1.6,
                py: 0.45,
                borderRadius: "20px",
                backgroundColor: COLORS.white,
                border: `1px solid ${COLORS.border}`,
                mb: { xs: 1.4, sm: 2 },
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "11px", sm: "12.5px" },
                  fontWeight: 600,
                  letterSpacing: "1.5px",
                  color: COLORS.green,
                  textTransform: "uppercase",
                }}
              >
                ANY CONDITION. ANY POSSIBILITY.
              </Typography>
            </Box>

            <Typography
              component="h1"
              sx={{
                fontSize: { xs: "34px", sm: "46px", md: "54px", lg: "58px" },
                lineHeight: 1.08,
                fontWeight: 700,
                letterSpacing: "-1px",
                color: COLORS.text,
                mb: { xs: 1.6, sm: 2.2 },
              }}
            >
              <Box
                component={motion.span}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                sx={{ display: "inline" }}
              >
                Conditions{" "}
              </Box>

              <Box
                component={motion.span}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                sx={{ color: COLORS.primary, display: "inline" }}
              >
                We Accept
              </Box>
            </Typography>

            <Typography
              sx={{
                color: COLORS.muted,
                fontSize: { xs: "14px", sm: "15.5px", md: "16.5px" },
                fontWeight: 400,
                lineHeight: 1.65,
                maxWidth: { xs: "100%", sm: "560px", md: "600px" },
                mb: { xs: 2.8, sm: 3.5 },
              }}
            >
              Broken, damaged or non-working? It may still have value.
              <br />
              We accept electronic devices in almost any condition.
            </Typography>

            {/* COLORFUL ECO FEATURE PILLS */}
            <Stack
              component={motion.div}
              variants={featureContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              direction="row"
              spacing={{ xs: 1.2, sm: 1.8 }}
              flexWrap="wrap"
              useFlexGap
              sx={{
                alignItems: "center",
                rowGap: 1.4,
                width: "100%",
              }}
            >
              {heroFeatures.map((feat) => (
                <Stack
                  key={feat.label}
                  component={motion.div}
                  variants={featureItem}
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  whileHover={{ scale: 1.05, y: -3 }}
                  transition={{ duration: 0.25 }}
                  sx={{
                    px: 1.5,
                    py: 0.8,
                    borderRadius: "12px",
                    backgroundColor: feat.bg,
                    border: `1px solid ${feat.border}`,
                    boxShadow: "0 4px 12px rgba(32, 166, 83, 0.06)",
                    cursor: "default",
                  }}
                >
                  <Box
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: "8px",
                      backgroundColor: feat.iconBg,
                      color: COLORS.white,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      "& svg": { fontSize: 17 },
                    }}
                  >
                    {feat.icon}
                  </Box>

                  <Typography
                    sx={{
                      fontSize: { xs: "12px", sm: "13px" },
                      fontWeight: 600,
                      color: COLORS.text,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {feat.label}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>

          {/* RIGHT COLORFUL QUOTE CARDS - DESKTOP */}
          {!isMobile && (
            <Box
              component={motion.div}
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              sx={{
                width: "44%",
                minHeight: "280px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-evenly",
                position: "relative",
                gap: { md: 2.5, lg: 4 },
              }}
            >
              {/* QUOTE CARD 1 */}
              <Box
                component={motion.div}
                initial={{ opacity: 0, rotate: -12, scale: 0.85 }}
                whileInView={{ opacity: 1, rotate: -4, scale: 1 }}
                viewport={{ once: true }}
                animate={{ y: [0, -7, 0] }}
                transition={{
                  y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 0.7, delay: 0.2 },
                }}
                whileHover={{ y: -10, rotate: -1, scale: 1.04 }}
                sx={{
                  width: { md: "175px", lg: "195px" },
                  p: 2.5,
                  borderRadius: "20px",
                  background:
                    "linear-gradient(145deg, #ffffff 0%, #e9fbea 100%)",
                  border: `1.5px solid ${COLORS.border}`,
                  boxShadow: "0 14px 30px rgba(32, 166, 83, 0.12)",
                  mt: -2,
                  cursor: "default",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Comic Sans MS', 'Segoe Print', cursive",
                    fontSize: { md: "28px", lg: "33px" },
                    lineHeight: 1.1,
                    fontWeight: 500,
                    color: COLORS.text,
                  }}
                >
                  Still
                  <br />
                  <Box component="span" sx={{ color: COLORS.primary }}>
                    Valuable
                  </Box>
                  <br />
                  Always
                </Typography>

                <Box
                  component={motion.div}
                  initial={{ width: 0 }}
                  whileInView={{ width: "95px" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.6 }}
                  sx={{
                    height: "3.5px",
                    borderRadius: "4px",
                    background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.lightGreen})`,
                    mt: 1.5,
                    transform: "rotate(-5deg)",
                  }}
                />
              </Box>

              {/* QUOTE CARD 2 */}
              <Box
                component={motion.div}
                initial={{ opacity: 0, rotate: 12, scale: 0.85 }}
                whileInView={{ opacity: 1, rotate: 3, scale: 1 }}
                viewport={{ once: true }}
                animate={{ y: [0, 7, 0] }}
                transition={{
                  y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 0.7, delay: 0.35 },
                }}
                whileHover={{ y: -10, rotate: 6, scale: 1.04 }}
                sx={{
                  width: { md: "185px", lg: "205px" },
                  p: 2.5,
                  borderRadius: "20px",
                  background: `linear-gradient(145deg, ${COLORS.green} 0%, ${COLORS.primary} 100%)`,
                  border: `1.5px solid ${COLORS.lightGreen}`,
                  boxShadow: "0 14px 30px rgba(22, 131, 68, 0.18)",
                  mt: 3,
                  cursor: "default",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Comic Sans MS', 'Segoe Print', cursive",
                    fontSize: { md: "25px", lg: "29px" },
                    lineHeight: 1.15,
                    fontWeight: 500,
                    color: COLORS.white,
                  }}
                >
                  Don't
                  <br />
                  Throw Away
                  <br />
                  <Box component="span" sx={{ color: COLORS.lightGreen }}>
                    Upgrade
                  </Box>
                  <br />
                  Tomorrow
                </Typography>

                <Box
                  component={motion.div}
                  initial={{ width: 0 }}
                  whileInView={{ width: "85px" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.8 }}
                  sx={{
                    height: "3.5px",
                    borderRadius: "4px",
                    backgroundColor: COLORS.lightGreen,
                    mt: 1.5,
                    transform: "rotate(-6deg)",
                  }}
                />
              </Box>
            </Box>
          )}
        </Box>
      </Box>

      {/* =====================================================
          ALL TYPES OF CONDITIONS (WITH REAL SCRAP IMAGES)
      ===================================================== */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "100%",
          boxSizing: "border-box",
          background: "linear-gradient(180deg, #ffffff 0%, #f5fff6 100%)",
          px: { xs: 2.5, sm: 4, md: 6, lg: 8 },
          py: { xs: 4, sm: 5, md: 6 },
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            width: "100%",
            textAlign: "center",
            mb: { xs: 3, sm: 3.5, md: 4.5 },
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "12px", sm: "13px" },
              fontWeight: 600,
              letterSpacing: "1.8px",
              color: COLORS.primary,
              mb: 0.8,
              textTransform: "uppercase",
            }}
          >
            WE ACCEPT
          </Typography>

          <Typography
            component="h2"
            sx={{
              fontSize: { xs: "28px", sm: "34px", md: "42px" },
              lineHeight: 1.12,
              fontWeight: 700,
              letterSpacing: "-0.8px",
              color: COLORS.text,
              mb: 1,
            }}
          >
            All Types of Conditions
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "14.5px", sm: "16px" },
              fontWeight: 400,
              lineHeight: 1.6,
              color: COLORS.muted,
              maxWidth: "680px",
              mx: "auto",
            }}
          >
            From minor issues to completely non-working devices, we accept a
            wide range of conditions.
          </Typography>
        </Box>

        {/* CONDITIONS GRID */}
        <Box
          component={motion.div}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          sx={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(3, minmax(0, 1fr))",
              lg: "repeat(5, minmax(0, 1fr))",
            },
            gap: { xs: 1.8, sm: 2, md: 2.2 },
            boxSizing: "border-box",
          }}
        >
          {conditions.map((item) => (
            <Box
              component={motion.div}
              key={item.title}
              variants={cardMotion}
              whileHover={{ y: -5 }}
              sx={{
                width: "100%",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                overflow: "hidden",
                backgroundColor: COLORS.white,
                border: `1px solid ${COLORS.border}`,
                borderRadius: "16px",
                boxShadow: "0 4px 14px rgba(32, 166, 83, 0.05)",
                transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                "&:hover": {
                  borderColor: COLORS.primary,
                  boxShadow: "0 12px 26px rgba(32, 166, 83, 0.12)",
                  "& .condition-img": {
                    transform: "scale(1.06)",
                  },
                },
              }}
            >
              {/* REAL SCRAP IMAGE */}
              <Box
                sx={{
                  width: "100%",
                  height: { xs: "165px", sm: "155px", md: "200px" },
                  overflow: "hidden",
                  backgroundColor: COLORS.paleGreen,
                  borderBottom: `1px solid ${COLORS.border}`,
                }}
              >
                <Box
                  component="img"
                  className="condition-img"
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.35s ease",
                  }}
                />
              </Box>

              {/* CARD TEXT */}
              <Box sx={{ p: { xs: 1.8, sm: 2 }, flex: 1 }}>
                <Typography
                  sx={{
                    fontSize: { xs: "16px", sm: "17px" },
                    fontWeight: 600,
                    color: COLORS.text,
                    lineHeight: 1.3,
                    mb: 0.5,
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: "13.5px", sm: "14px" },
                    fontWeight: 400,
                    lineHeight: 1.55,
                    color: COLORS.muted,
                  }}
                >
                  {item.description}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        {/* =====================================================
            GREEN CTA BANNER
        ===================================================== */}
        <Box
          component={motion.div}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          sx={{
            width: "100%",
            mt: { xs: 4, sm: 5, md: 6 },
          }}
        >
          <Box
            component={motion.div}
            variants={fadeUp}
            sx={{
              width: "100%",
              position: "relative",
              overflow: "hidden",
              borderRadius: "16px",
              background: `linear-gradient(115deg, ${COLORS.green} 0%, ${COLORS.primary} 100%)`,
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { xs: "stretch", md: "center" },
              px: { xs: 2.5, sm: 3.5, md: 4.5 },
              py: { xs: 3, sm: 3.5, md: 2.8 },
              gap: { xs: 2.5, md: 2 },
              boxSizing: "border-box",
            }}
          >
            {/* BACKGROUND SHAPE */}
            <Box
              component={motion.div}
              animate={{ x: [0, 25, 0], scale: [1, 1.04, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              sx={{
                position: "absolute",
                width: { xs: "400px", md: "700px" },
                height: { xs: "220px", md: "300px" },
                borderRadius: "50%",
                background: "rgba(255,255,255,0.09)",
                left: { xs: "20%", md: "38%" },
                bottom: { xs: "-170px", md: "-230px" },
                transform: "rotate(-12deg)",
                pointerEvents: "none",
              }}
            />

            {/* CTA LEFT */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flex: { md: 1 },
                minWidth: 0,
                position: "relative",
                zIndex: 2,
              }}
            >
              <Box
                component={motion.div}
                whileHover={{ scale: 1.1, rotate: 4 }}
                transition={{ duration: 0.25 }}
                sx={{
                  flexShrink: 0,
                  width: { xs: 48, sm: 56 },
                  height: { xs: 56, sm: 64 },
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: COLORS.lightGreen,
                  mr: { xs: 1.5, sm: 2 },
                }}
              >
                <SpaIcon
                  sx={{
                    fontSize: { xs: 44, sm: 54 },
                    transform: "rotate(-8deg)",
                  }}
                />
              </Box>

              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography
                  sx={{
                    color: COLORS.lightGreen,
                    fontSize: { xs: "11px", sm: "12px" },
                    fontWeight: 500,
                    letterSpacing: "1.2px",
                    mb: "4px",
                  }}
                >
                  LET'S MAKE A DIFFERENCE
                </Typography>

                <Typography
                  sx={{
                    color: COLORS.white,
                    fontSize: { xs: "20px", sm: "24px", md: "25px" },
                    lineHeight: 1.25,
                    fontWeight: 600,
                    mb: "5px",
                  }}
                >
                  No Matter the Condition, We’ll Take a Look.
                </Typography>

                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.92)",
                    fontSize: { xs: "13px", sm: "14px" },
                    fontWeight: 400,
                    lineHeight: 1.45,
                  }}
                >
                  Get in touch with our team to know if your device qualifies.
                </Typography>
              </Box>
            </Box>

            {/* BUTTON */}
            <Box
              sx={{
                position: "relative",
                zIndex: 2,
                display: "flex",
                justifyContent: "center",
                width: { xs: "100%", md: "auto" },
                mx: { xs: 0, md: 1.5 },
              }}
            >
              <Button
                component={motion.button}
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate("/contact")}
                sx={{
                  minWidth: { xs: "155px", md: "148px" },
                  height: "44px",
                  borderRadius: "10px",
                  backgroundColor: COLORS.white,
                  color: COLORS.text,
                  textTransform: "none",
                  fontSize: "14px",
                  fontWeight: 600,
                  boxShadow: "none",
                  "&:hover": {
                    backgroundColor: COLORS.paleGreen,
                    boxShadow: "none",
                  },
                }}
              >
                Contact Us
              </Button>
            </Box>

            {/* DIVIDER */}
            <Box
              sx={{
                width: "1px",
                height: "60px",
                backgroundColor: "rgba(255,255,255,0.3)",
                flexShrink: 0,
                mx: 1.5,
                display: { xs: "none", md: "block" },
              }}
            />

            {/* CTA ECO FEATURES */}
            <Box
              sx={{
                position: "relative",
                zIndex: 2,
                display: { xs: "grid", md: "flex" },
                gridTemplateColumns: "repeat(3, 1fr)",
                alignItems: "center",
                justifyContent: "space-between",
                width: { xs: "100%", md: "265px" },
                gap: { xs: 1, md: 2 },
              }}
            >
              <Box component={motion.div} whileHover={{ y: -4 }} sx={{ textAlign: "center" }}>
                <RecyclingIcon sx={{ color: COLORS.lightGreen, fontSize: 28, mb: "3px" }} />
                <Typography sx={{ color: COLORS.white, fontSize: "11px", fontWeight: 500, lineHeight: 1.2 }}>
                  Reduce
                  <br />
                  E-Waste
                </Typography>
              </Box>

              <Box component={motion.div} whileHover={{ y: -4 }} sx={{ textAlign: "center" }}>
                <EcoIcon sx={{ color: COLORS.lightGreen, fontSize: 28, mb: "3px" }} />
                <Typography sx={{ color: COLORS.white, fontSize: "11px", fontWeight: 500, lineHeight: 1.2 }}>
                  Reuse
                  <br />
                  Devices
                </Typography>
              </Box>

              <Box component={motion.div} whileHover={{ y: -4 }} sx={{ textAlign: "center" }}>
                <PublicIcon sx={{ color: COLORS.lightGreen, fontSize: 28, mb: "3px" }} />
                <Typography sx={{ color: COLORS.white, fontSize: "11px", fontWeight: 500, lineHeight: 1.2 }}>
                  A Cleaner
                  <br />
                  Tomorrow
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* =====================================================
            TRUST SECTION
        ===================================================== */}
        <Box
          sx={{
            width: "100%",
            mt: { xs: 3, sm: 4 },
            py: { xs: 2.5, sm: 3 },
            px: { xs: 2, sm: 3 },
            backgroundColor: COLORS.background,
            borderRadius: "14px",
            border: `1px solid ${COLORS.border}`,
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(3, minmax(0, 1fr))",
            },
            gap: { xs: 2, sm: 2.5 },
            alignItems: "center",
            boxSizing: "border-box",
          }}
        >
          {trustItems.map((item) => (
            <Box
              component={motion.div}
              key={item.title}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: { xs: "flex-start", sm: "center" },
                gap: 1.5,
                minWidth: 0,
              }}
            >
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  borderRadius: "12px",
                  backgroundColor: COLORS.paleGreen,
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: COLORS.primary,
                  "& svg": { fontSize: 26 },
                }}
              >
                {item.icon}
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: { xs: "15px", sm: "16px" },
                    fontWeight: 600,
                    color: COLORS.text,
                    lineHeight: 1.25,
                    mb: "3px",
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "13px", sm: "14px" },
                    fontWeight: 400,
                    color: COLORS.muted,
                    lineHeight: 1.45,
                  }}
                >
                  {item.description}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Weaccept;