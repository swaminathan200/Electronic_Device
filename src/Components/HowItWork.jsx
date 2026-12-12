import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  ThemeProvider,
  createTheme,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import {
  PhoneAndroid,
  LocalShipping,
  Payment,
  ExpandMore,
  Security,
  SupportAgent,
  Speed,
  VerifiedUser,
} from "@mui/icons-material";

// ==================== MULTI-COLOR ECO THEME ====================
const COLORS = {
  primary: "#20a653",
  green: "#168344",
  lightGreen: "#83ff9c",
  paleGreen: "#e9fbea",
  background: "#f5fff6",
  white: "#ffffff",
  text: "#245b39",
  muted: "#577560",
  border: "#cbead1",
};

const theme = createTheme({
  palette: {
    primary: { main: COLORS.primary },
    background: { default: COLORS.background },
    text: { primary: COLORS.text, secondary: COLORS.muted },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: { borderRadius: 16 },
});

// ==================== ANIMATION VARIANTS ====================
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardMotion = {
  hidden: { opacity: 0, y: 26, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

// ==================== COLORFUL STEPS DATA ====================
const steps = [
  {
    number: "01",
    icon: <PhoneAndroid />,
    title: "Share Device Details",
    description:
      "Tell us your device brand, model and condition. It only takes a few minutes.",
    accent: "#20a653",
    bgGradient: "linear-gradient(135deg, #e6f9ea 0%, #c6f3d2 100%)",
    cardTint: "#f7fff9",
    borderColor: "#b8e6c3",
    numColor: "#d6f5de",
  },
  {
    number: "02",
    icon: <VerifiedUser />,
    title: "Device Evaluation",
    description:
      "Our team checks the device condition and provides a fair value based on its current condition.",
    accent: "#0d9488",
    bgGradient: "linear-gradient(135deg, #e0f7f5 0%, #bcebe6 100%)",
    cardTint: "#f5fcfb",
    borderColor: "#b0e3de",
    numColor: "#d0f2ee",
  },
  {
    number: "03",
    icon: <LocalShipping />,
    title: "Pickup or Handover",
    description:
      "Choose a convenient pickup time or hand over your device at our collection point.",
    accent: "#f59e0b",
    bgGradient: "linear-gradient(135deg, #fef5e2 0%, #fde6b8 100%)",
    cardTint: "#fffcf5",
    borderColor: "#f7dfa8",
    numColor: "#fcecc8",
  },
  {
    number: "04",
    icon: <Payment />,
    title: "Get Paid",
    description:
      "Once the device is verified, receive your payment quickly through your preferred method.",
    accent: "#8b5cf6",
    bgGradient: "linear-gradient(135deg, #f2ecff 0%, #e1d4ff 100%)",
    cardTint: "#fbf9ff",
    borderColor: "#d8c8fc",
    numColor: "#eae0ff",
  },
];

// ==================== COLORFUL BENEFITS DATA ====================
const benefits = [
  {
    icon: <VerifiedUser />,
    title: "Fair Evaluation",
    description:
      "Every device is evaluated transparently based on its actual condition.",
    iconBg: "#e6f9ea",
    iconColor: "#20a653",
    borderAccent: "#20a653",
  },
  {
    icon: <Security />,
    title: "Secure Handling",
    description:
      "Your device is handled safely throughout the entire process.",
    iconBg: "#e0f7f5",
    iconColor: "#0d9488",
    borderAccent: "#0d9488",
  },
  {
    icon: <Speed />,
    title: "Quick Response",
    description:
      "Get a quick response and move through the process without unnecessary delays.",
    iconBg: "#fef5e2",
    iconColor: "#d97706",
    borderAccent: "#f59e0b",
  },
  {
    icon: <SupportAgent />,
    title: "Dedicated Support",
    description:
      "Our team is available to guide you whenever you need assistance.",
    iconBg: "#ffe8ef",
    iconColor: "#e11d48",
    borderAccent: "#f43f5e",
  },
];

// ==================== FAQ DATA ====================
const faqs = [
  {
    question: "What type of devices can I sell?",
    answer:
      "We accept damaged, broken, old and non-working electronic devices. You can check our Conditions We Accept page for more details.",
    tagColor: "#20a653",
  },
  {
    question: "Can I sell a device that does not turn on?",
    answer:
      "Yes. Completely non-working devices can also be evaluated based on their condition, model and usable components.",
    tagColor: "#0d9488",
  },
  {
    question: "Do I need the original box or accessories?",
    answer:
      "No. You can still submit your device without the original box or accessories. The final value depends on the device condition.",
    tagColor: "#f59e0b",
  },
  {
    question: "How will I receive my payment?",
    answer:
      "After the device verification process is completed, payment can be provided through the available payment methods.",
    tagColor: "#8b5cf6",
  },
];

// ==================== MAIN COMPONENT ====================
export default function HowItWorks() {
  const [expanded, setExpanded] = useState(false);
  const handleChange = (panel) => (_, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };
  const navigate = useNavigate();

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: "100vh",
          background: COLORS.background,
          color: COLORS.text,
          overflow: "hidden",
        }}
      >
        {/* ==================== HERO SECTION ==================== */}
        <Box
          component={motion.div}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          sx={{
            position: "relative",
            overflow: "hidden",
            background:
              "linear-gradient(125deg, #e9fbea 0%, #d4f7dc 45%, #e2f8f3 100%)",
            borderBottom: `1px solid ${COLORS.border}`,
            pt: { xs: 6, sm: 7, md: 8 },
            pb: { xs: 5.5, sm: 6.5, md: 7.5 },
          }}
        >
          {/* Floating Colorful Eco Orbs */}
          <Box
            component={motion.div}
            animate={{ x: [0, 22, 0], y: [0, -15, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            sx={{
              position: "absolute",
              width: { xs: 180, md: 320 },
              height: { xs: 180, md: 320 },
              borderRadius: "50%",
              background: "rgba(32, 166, 83, 0.14)",
              left: -80,
              top: -80,
              pointerEvents: "none",
            }}
          />
          <Box
            component={motion.div}
            animate={{ x: [0, -24, 0], y: [0, 18, 0], scale: [1, 1.06, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            sx={{
              position: "absolute",
              width: { xs: 200, md: 360 },
              height: { xs: 200, md: 360 },
              borderRadius: "50%",
              background: "rgba(13, 148, 136, 0.12)",
              right: -90,
              bottom: -110,
              pointerEvents: "none",
            }}
          />
          <Box
            component={motion.div}
            animate={{ y: [0, -14, 0], scale: [1, 1.12, 1] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            sx={{
              position: "absolute",
              width: { xs: 90, md: 140 },
              height: { xs: 90, md: 140 },
              borderRadius: "50%",
              background: "rgba(245, 158, 11, 0.12)",
              right: { xs: "10%", md: "18%" },
              top: "18%",
              pointerEvents: "none",
            }}
          />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
            <Box sx={{ maxWidth: "820px", mx: "auto", textAlign: "center" }}>
              <Box
                sx={{
                  display: "inline-block",
                  px: 2,
                  py: 0.5,
                  borderRadius: "20px",
                  backgroundColor: COLORS.white,
                  border: `1px solid ${COLORS.border}`,
                  mb: 1.5,
                }}
              >
                <Typography
                  sx={{
                    color: COLORS.green,
                    fontSize: { xs: "0.78rem", sm: "0.85rem" },
                    fontWeight: 600,
                    letterSpacing: "1.8px",
                  }}
                >
                  OUR PROCESS
                </Typography>
              </Box>

              <Typography
                component={motion.h1}
                variants={fadeUp}
                sx={{
                  fontSize: { xs: "2.2rem", sm: "2.9rem", md: "3.7rem" },
                  lineHeight: 1.1,
                  fontWeight: 700,
                  letterSpacing: "-1px",
                  color: COLORS.text,
                }}
              >
                How BismiScrap {" "}
                <Box component="span" sx={{ color: COLORS.primary }}>
                  Works
                </Box>
              </Typography>

              <Typography
                component={motion.p}
                variants={fadeUp}
                sx={{
                  mt: 2,
                  color: COLORS.muted,
                  fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.12rem" },
                  fontWeight: 400,
                  lineHeight: 1.75,
                  maxWidth: "680px",
                  mx: "auto",
                }}
              >
                Selling your damaged or non-working device is simple,
                transparent and hassle-free. Follow four easy steps and turn
                your unused device into value.
              </Typography>
            </Box>
          </Container>
        </Box>

        {/* ==================== 4-STEP COLORFUL PROCESS ==================== */}
        <Container maxWidth="lg">
          <Box sx={{ py: { xs: 5, md: 7.5 } }}>
            <Box
              component={motion.div}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              sx={{ textAlign: "center", mb: { xs: 4, md: 5.5 } }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "1.75rem", sm: "2.1rem", md: "2.45rem" },
                  fontWeight: 700,
                  color: COLORS.text,
                }}
              >
                A Simple{" "}
                <Box component="span" sx={{ color: COLORS.primary }}>
                  4-Step Process
                </Box>
              </Typography>
              <Typography
                sx={{
                  mt: 1,
                  color: COLORS.muted,
                  fontSize: { xs: "0.92rem", md: "1.05rem" },
                  fontWeight: 400,
                }}
              >
                From device details to payment, we keep everything clear.
              </Typography>
            </Box>

            <Box
              component={motion.div}
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(4, 1fr)",
                },
                gap: { xs: 2.5, md: 2.2 },
              }}
            >
              {steps.map((step, index) => (
                <Box
                  component={motion.div}
                  key={step.number}
                  variants={cardMotion}
                  sx={{ position: "relative", display: "flex", height: "100%" }}
                >
                  {index !== steps.length - 1 && (
                    <Box
                      sx={{
                        display: { xs: "none", md: "block" },
                        position: "absolute",
                        top: "64px",
                        right: "-18px",
                        width: "36px",
                        borderTop: `2px dashed ${step.accent}`,
                        zIndex: 2,
                      }}
                    />
                  )}
                  <Card
                    component={motion.div}
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.25 }}
                    elevation={0}
                    sx={{
                      width: "100%",
                      display: "flex",
                      flexDirection: "column",
                      borderRadius: "20px",
                      background: step.cardTint,
                      border: `1.5px solid ${step.borderColor}`,
                      boxShadow: "0 8px 26px rgba(32, 166, 83, 0.06)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        borderColor: step.accent,
                        boxShadow: `0 16px 36px ${step.accent}24`,
                      },
                    }}
                  >
                    <CardContent
                      sx={{
                        p: { xs: 2.8, md: 3.2 },
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        flexGrow: 1,
                      }}
                    >
                      <Typography
                        sx={{
                          alignSelf: "flex-end",
                          fontSize: "2.1rem",
                          lineHeight: 1,
                          fontWeight: 700,
                          color: step.numColor,
                          mb: -1,
                        }}
                      >
                        {step.number}
                      </Typography>

                      <Box
                        component={motion.div}
                        whileHover={{ scale: 1.12, rotate: 6 }}
                        transition={{ duration: 0.25 }}
                        sx={{
                          width: 74,
                          height: 74,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: step.bgGradient,
                          color: step.accent,
                          mb: 2.5,
                          "& svg": { fontSize: 36 },
                        }}
                      >
                        {step.icon}
                      </Box>

                      <Typography
                        sx={{
                          fontSize: { xs: "1.1rem", md: "1.18rem" },
                          fontWeight: 600,
                          color: COLORS.text,
                          lineHeight: 1.35,
                          mb: 1,
                        }}
                      >
                        {step.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: COLORS.muted,
                          fontSize: { xs: "0.88rem", md: "0.93rem" },
                          fontWeight: 400,
                          lineHeight: 1.65,
                          mb: 2.5,
                        }}
                      >
                        {step.description}
                      </Typography>

                      <Box
                        sx={{
                          width: 46,
                          height: 3.5,
                          borderRadius: 5,
                          background: step.accent,
                          mt: "auto",
                        }}
                      />
                    </CardContent>
                  </Card>
                </Box>
              ))}
            </Box>

            {/* ==================== WHY CHOOSE OUR PROCESS ==================== */}
            <Box
              component={motion.div}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              sx={{
                my: { xs: 5, md: 7.5 },
                background:
                  "linear-gradient(135deg, #e9fbea 0%, #f4fcf6 50%, #e4f8f3 100%)",
                border: `1.5px solid ${COLORS.border}`,
                borderRadius: { xs: "20px", md: "26px" },
                p: { xs: 3, sm: 4, md: 5.5 },
              }}
            >
              <Box sx={{ textAlign: "center", mb: { xs: 3.5, md: 4.5 } }}>
                <Typography
                  sx={{
                    color: COLORS.primary,
                    fontWeight: 600,
                    fontSize: "0.85rem",
                    letterSpacing: "1.6px",
                    mb: 0.8,
                  }}
                >
                  WHY CHOOSE OUR PROCESS
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: "1.7rem", md: "2.3rem" },
                    color: COLORS.text,
                  }}
                >
                  Simple Process.{" "}
                  <Box component="span" sx={{ color: COLORS.primary }}>
                    Clear Value.
                  </Box>
                </Typography>
                <Typography
                  sx={{
                    mt: 1,
                    color: COLORS.muted,
                    fontSize: "0.98rem",
                    fontWeight: 400,
                  }}
                >
                  We make selling damaged electronics easier from start to
                  finish.
                </Typography>
              </Box>

              <Box
                component={motion.div}
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    md: "repeat(4, 1fr)",
                  },
                  gap: 2,
                }}
              >
                {benefits.map((benefit) => (
                  <Box
                    component={motion.div}
                    key={benefit.title}
                    variants={cardMotion}
                    whileHover={{ y: -5 }}
                    sx={{
                      textAlign: "center",
                      p: 2.5,
                      borderRadius: "18px",
                      backgroundColor: COLORS.white,
                      border: `1px solid ${COLORS.border}`,
                      borderTop: `3.5px solid ${benefit.borderAccent}`,
                      boxShadow: "0 6px 18px rgba(32, 166, 83, 0.05)",
                    }}
                  >
                    <Box
                      component={motion.div}
                      whileHover={{ scale: 1.12, rotate: 5 }}
                      sx={{
                        width: 58,
                        height: 58,
                        mx: "auto",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "50%",
                        background: benefit.iconBg,
                        color: benefit.iconColor,
                        mb: 1.8,
                        "& svg": { fontSize: 28 },
                      }}
                    >
                      {benefit.icon}
                    </Box>

                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: "1.05rem",
                        color: COLORS.text,
                      }}
                    >
                      {benefit.title}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 0.8,
                        color: COLORS.muted,
                        fontSize: "0.88rem",
                        fontWeight: 400,
                        lineHeight: 1.6,
                      }}
                    >
                      {benefit.description}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* ==================== COLORFUL FAQ SECTION ==================== */}
            <Box
              sx={{
                maxWidth: "900px",
                mx: "auto",
                mb: { xs: 5, md: 7.5 },
              }}
            >
              <Box
                component={motion.div}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                sx={{ textAlign: "center", mb: 3.5 }}
              >
                <Typography
                  sx={{
                    color: COLORS.primary,
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    letterSpacing: "1.6px",
                  }}
                >
                  FAQ
                </Typography>
                <Typography
                  sx={{
                    mt: 0.6,
                    fontWeight: 700,
                    fontSize: { xs: "1.75rem", md: "2.3rem" },
                    color: COLORS.text,
                  }}
                >
                  Frequently Asked Questions
                </Typography>
                <Typography
                  sx={{
                    mt: 0.8,
                    color: COLORS.muted,
                    fontSize: "0.96rem",
                    fontWeight: 400,
                  }}
                >
                  Everything you need to know about our process.
                </Typography>
              </Box>

              {faqs.map((faq, index) => (
                <Accordion
                  component={motion.div}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  key={index}
                  expanded={expanded === `panel${index}`}
                  onChange={handleChange(`panel${index}`)}
                  elevation={0}
                  sx={{
                    mb: 1.5,
                    borderRadius: "14px !important",
                    border: `1px solid ${COLORS.border}`,
                    borderLeft: `4px solid ${faq.tagColor}`,
                    background: COLORS.white,
                    "&:before": { display: "none" },
                    "&.Mui-expanded": {
                      margin: "0 0 12px 0",
                      borderColor: faq.tagColor,
                      boxShadow: "0 8px 20px rgba(32, 166, 83, 0.08)",
                    },
                  }}
                >
                  <AccordionSummary
                    expandIcon={
                      <motion.div
                        animate={{
                          rotate: expanded === `panel${index}` ? 180 : 0,
                        }}
                        transition={{ duration: 0.25 }}
                      >
                        <ExpandMore sx={{ color: faq.tagColor }} />
                      </motion.div>
                    }
                    sx={{
                      px: { xs: 2, sm: 3 },
                      minHeight: "62px",
                      "& .MuiAccordionSummary-content": { my: 1.4 },
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: { xs: "0.95rem", md: "1.03rem" },
                        color: COLORS.text,
                      }}
                    >
                      {faq.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: { xs: 2, sm: 3 }, pb: 2.5 }}>
                    <Typography
                      sx={{
                        color: COLORS.muted,
                        fontSize: "0.92rem",
                        fontWeight: 400,
                        lineHeight: 1.75,
                      }}
                    >
                      {faq.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>

            {/* ==================== COLORFUL ECO CTA BANNER ==================== */}
            <Box
              component={motion.div}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              sx={{
                mb: { xs: 4, md: 6 },
                borderRadius: { xs: "20px", md: "26px" },
                overflow: "hidden",
                position: "relative",
                background:
                  "linear-gradient(125deg, #168344 0%, #20a653 55%, #0d9488 100%)",
                color: COLORS.white,
                textAlign: "center",
                px: { xs: 3, sm: 5, md: 8 },
                py: { xs: 4.5, sm: 5.5, md: 6.5 },
                boxShadow: "0 18px 42px rgba(22, 131, 68, 0.22)",
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "1.75rem", sm: "2.15rem", md: "2.7rem" },
                  fontWeight: 700,
                  lineHeight: 1.2,
                }}
              >
                Ready to Sell Your Device?
              </Typography>
              <Typography
                sx={{
                  mt: 1.5,
                  color: "rgba(255, 255, 255, 0.94)",
                  fontSize: { xs: "0.92rem", md: "1.05rem" },
                  fontWeight: 400,
                  lineHeight: 1.7,
                  maxWidth: "640px",
                  mx: "auto",
                }}
              >
                Get started today and turn your damaged or unused electronics
                into value with a simple and transparent process.
              </Typography>
              <Button
                component={motion.button}
                variant="contained"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate("/contact")}
                sx={{
                  mt: 3,
                  px: { xs: 3.5, md: 4.5 },
                  py: 1.35,
                  borderRadius: "30px",
                  background: COLORS.white,
                  color: COLORS.text,
                  fontWeight: 600,
                  textTransform: "none",
                  fontSize: "0.98rem",
                  boxShadow: "none",
                  "&:hover": {
                    background: COLORS.paleGreen,
                    boxShadow: "none",
                  },
                }}
              >
                Contact Us →
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}