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

const BLUE = "#0866ff";
const DARK = "#0f172a";
const TEXT = "#475569";
const LIGHT_BLUE = "#eef6ff";

const theme = createTheme({
  palette: {
    primary: { main: BLUE },
    background: { default: "#f7faff" },
    text: { primary: DARK, secondary: TEXT },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: { borderRadius: 16 },
});

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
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
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const steps = [
  {
    number: "01",
    icon: <PhoneAndroid />,
    title: "Share Device Details",
    description:
      "Tell us your device brand, model and condition. It only takes a few minutes.",
  },
  {
    number: "02",
    icon: <VerifiedUser />,
    title: "Device Evaluation",
    description:
      "Our team checks the device condition and provides a fair value based on its current condition.",
  },
  {
    number: "03",
    icon: <LocalShipping />,
    title: "Pickup or Handover",
    description:
      "Choose a convenient pickup time or hand over your device at our collection point.",
  },
  {
    number: "04",
    icon: <Payment />,
    title: "Get Paid",
    description:
      "Once the device is verified, receive your payment quickly through your preferred method.",
  },
];

const benefits = [
  {
    icon: <VerifiedUser />,
    title: "Fair Evaluation",
    description:
      "Every device is evaluated transparently based on its actual condition.",
  },
  {
    icon: <Security />,
    title: "Secure Handling",
    description:
      "Your device is handled safely throughout the entire process.",
  },
  {
    icon: <Speed />,
    title: "Quick Response",
    description:
      "Get a quick response and move through the process without unnecessary delays.",
  },
  {
    icon: <SupportAgent />,
    title: "Dedicated Support",
    description:
      "Our team is available to guide you whenever you need assistance.",
  },
];

const faqs = [
  {
    question: "What type of devices can I sell?",
    answer:
      "We accept damaged, broken, old and non-working electronic devices. You can check our Conditions We Accept page for more details.",
  },
  {
    question: "Can I sell a device that does not turn on?",
    answer:
      "Yes. Completely non-working devices can also be evaluated based on their condition, model and usable components.",
  },
  {
    question: "Do I need the original box or accessories?",
    answer:
      "No. You can still submit your device without the original box or accessories. The final value depends on the device condition.",
  },
  {
    question: "How will I receive my payment?",
    answer:
      "After the device verification process is completed, payment can be provided through the available payment methods.",
  },
];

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
          background: "#f7faff",
          color: DARK,
          overflow: "hidden",
        }}
      >
        <Box
          component={motion.div}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          sx={{
            background:
              "linear-gradient(135deg, #0038a8 0%, #004fe6 50%, #3b82f6 100%)",
            borderBottom: "1px solid #e5edf8",
            pt: { xs: 7, sm: 8, md: 10 },
            pb: { xs: 6, sm: 7, md: 8 },
          }}
        >
          <Container maxWidth="lg">
            <Box sx={{ maxWidth: "850px", mx: "auto", textAlign: "center" }}>
              <Typography
                component={motion.p}
                variants={fadeUp}
                sx={{
                  color: "#ffffff",
                  fontSize: { xs: "0.78rem", sm: "0.85rem", md: "0.9rem" },
                  fontWeight: 800,
                  letterSpacing: "2px",
                  mb: 1.5,
                }}
              >
                OUR PROCESS
              </Typography>
              <Typography
                component={motion.h1}
                variants={fadeUp}
                sx={{
                  fontSize: { xs: "2.1rem", sm: "2.7rem", md: "3.6rem" },
                  lineHeight: 1.1,
                  fontWeight: 800,
                  letterSpacing: "-1.5px",
                  color: DARK,
                }}
              >
                How It{" "}
                <Box component="span" sx={{ color: "#ffffff" }}>
                  Works
                </Box>
              </Typography>
              <Typography
                component={motion.p}
                variants={fadeUp}
                sx={{
                  mt: 2,
                  color: "#e5efff",
                  fontSize: { xs: "0.9rem", sm: "1rem", md: "1.08rem" },
                  lineHeight: 1.8,
                  maxWidth: "700px",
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

        <Container maxWidth="lg">
          <Box sx={{ py: { xs: 6, md: 9 } }}>
            <Box
              component={motion.div}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "1.7rem", sm: "2rem", md: "2.35rem" },
                  fontWeight: 800,
                  color: DARK,
                }}
              >
                A Simple{" "}
                <Box component="span" sx={{ color: BLUE }}>
                  4-Step Process
                </Box>
              </Typography>
              <Typography sx={{ mt: 1, color: TEXT, fontSize: { xs: "0.88rem", md: "1rem" } }}>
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
                gap: { xs: 3, sm: 3, md: 2 },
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
                        display: { xs: "none", sm: "none", md: "block" },
                        position: "absolute",
                        top: "61px",
                        right: "-18px",
                        width: "36px",
                        borderTop: `2px dashed ${BLUE}`,
                        zIndex: 2,
                      }}
                    />
                  )}
                  <Card
                    component={motion.div}
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.25 }}
                    elevation={0}
                    sx={{
                      width: "100%",
                      minHeight: { xs: "300px", sm: "310px", md: "325px" },
                      display: "flex",
                      flexDirection: "column",
                      borderRadius: "20px",
                      background: "#ffffff",
                      border: "1px solid #e2eaf5",
                      boxShadow: "0 10px 35px rgba(15, 23, 42, 0.06)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        borderColor: "#b9d3ff",
                        boxShadow: "0 18px 45px rgba(8, 102, 255, 0.12)",
                      },
                    }}
                  >
                    <CardContent
                      sx={{
                        p: { xs: 3, sm: 3.2, md: 3.5 },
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
                          fontSize: "2.2rem",
                          lineHeight: 1,
                          fontWeight: 900,
                          color: "#e5efff",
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
                          width: 76,
                          height: 76,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background:
                            "linear-gradient(135deg, #edf5ff, #dceaff)",
                          color: BLUE,
                          mb: 3,
                          "& svg": { fontSize: 38 },
                        }}
                      >
                        {step.icon}
                      </Box>
                      <Typography
                        sx={{
                          fontSize: { xs: "1.05rem", md: "1.12rem" },
                          fontWeight: 800,
                          color: DARK,
                          lineHeight: 1.35,
                          minHeight: { xs: "auto", md: "52px" },
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {step.title}
                      </Typography>
                      <Typography
                        sx={{
                          mt: 1.5,
                          color: TEXT,
                          fontSize: { xs: "0.83rem", md: "0.88rem" },
                          lineHeight: 1.7,
                        }}
                      >
                        {step.description}
                      </Typography>
                      <Box
                        component={motion.div}
                        whileHover={{ width: 60 }}
                        sx={{
                          width: 42,
                          height: 3,
                          borderRadius: 5,
                          background: BLUE,
                          mt: "auto",
                        }}
                      />
                    </CardContent>
                  </Card>
                </Box>
              ))}
            </Box>

            <Box
              component={motion.div}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              sx={{
                mb: { xs: 6, md: 9 },
                mt: { xs: 6, md: 9 },
                background: LIGHT_BLUE,
                border: "1px solid #dcecff",
                borderRadius: { xs: "20px", md: "28px" },
                p: { xs: 3, sm: 4, md: 6 },
              }}
            >
              <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
                <Typography
                  sx={{
                    color: BLUE,
                    fontWeight: 800,
                    fontSize: "0.82rem",
                    letterSpacing: "1.5px",
                    mb: 1,
                  }}
                >
                  WHY CHOOSE OUR PROCESS
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: "1.65rem", md: "2.25rem" },
                    color: DARK,
                  }}
                >
                  Simple Process.{" "}
                  <Box component="span" sx={{ color: BLUE }}>
                    Clear Value.
                  </Box>
                </Typography>
                <Typography sx={{ mt: 1, color: TEXT, fontSize: "0.95rem" }}>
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
                }}
              >
                {benefits.map((benefit, index) => (
                  <Box
                    component={motion.div}
                    key={benefit.title}
                    variants={cardMotion}
                    whileHover={{ y: -5, scale: 1.02 }}
                    sx={{
                      textAlign: "center",
                      px: { xs: 2, md: 3 },
                      py: { xs: 2.5, md: 1 },
                      borderRight: {
                        md:
                          index !== benefits.length - 1
                            ? "1px solid #cfe1fa"
                            : "none",
                      },
                      borderBottom: {
                        xs:
                          index !== benefits.length - 1
                            ? "1px solid #cfe1fa"
                            : "none",
                        sm: index < 2 ? "1px solid #cfe1fa" : "none",
                        md: "none",
                      },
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
                        background: "#ffffff",
                        color: BLUE,
                        mb: 2,
                        boxShadow: "0 8px 20px rgba(8,102,255,0.08)",
                        "& svg": { fontSize: 29 },
                      }}
                    >
                      {benefit.icon}
                    </Box>
                    <Typography sx={{ fontWeight: 800, fontSize: "1rem", color: DARK }}>
                      {benefit.title}
                    </Typography>
                    <Typography
                      sx={{
                        mt: 1,
                        color: TEXT,
                        fontSize: "0.82rem",
                        lineHeight: 1.65,
                      }}
                    >
                      {benefit.description}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            <Box
              sx={{
                maxWidth: "900px",
                mx: "auto",
                mb: { xs: 6, md: 9 },
              }}
            >
              <Box
                component={motion.div}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                sx={{ textAlign: "center", mb: 4 }}
              >
                <Typography
                  sx={{
                    color: BLUE,
                    fontSize: "0.82rem",
                    fontWeight: 800,
                    letterSpacing: "1.5px",
                  }}
                >
                  FAQ
                </Typography>
                <Typography
                  sx={{
                    mt: 0.7,
                    fontWeight: 800,
                    fontSize: { xs: "1.7rem", md: "2.25rem" },
                    color: DARK,
                  }}
                >
                  Frequently Asked Questions
                </Typography>
                <Typography sx={{ mt: 1, color: TEXT, fontSize: "0.92rem" }}>
                  Everything you need to know about our process.
                </Typography>
              </Box>

              {faqs.map((faq, index) => (
                <Accordion
                  component={motion.div}
                  initial={{ opacity: 0, y: 18 }}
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
                    border: "1px solid #e1e9f5",
                    background: "#ffffff",
                    "&:before": { display: "none" },
                    "&.Mui-expanded": {
                      margin: "0 0 12px 0",
                      borderColor: "#bdd5ff",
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
                        <ExpandMore sx={{ color: BLUE }} />
                      </motion.div>
                    }
                    sx={{
                      px: { xs: 2, sm: 3 },
                      minHeight: "64px",
                      "& .MuiAccordionSummary-content": { my: 1.5 },
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: { xs: "0.9rem", md: "0.98rem" },
                        color: DARK,
                      }}
                    >
                      {faq.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: { xs: 2, sm: 3 }, pb: 3 }}>
                    <Typography
                      sx={{
                        color: TEXT,
                        fontSize: "0.88rem",
                        lineHeight: 1.8,
                      }}
                    >
                      {faq.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>

            <Box
              component={motion.div}
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              sx={{
                mb: { xs: 6, md: 9 },
                borderRadius: { xs: "20px", md: "28px" },
                overflow: "hidden",
                background:
                  "linear-gradient(135deg, #062e73 0%, #0866ff 100%)",
                color: "#ffffff",
                textAlign: "center",
                px: { xs: 3, sm: 5, md: 8 },
                py: { xs: 5, sm: 6, md: 7 },
                boxShadow: "0 20px 50px rgba(8,102,255,0.22)",
              }}
            >
              <Typography
                sx={{
                  fontSize: {
                    xs: "1.7rem",
                    sm: "2rem",
                    md: "2.65rem",
                  },
                  fontWeight: 800,
                  lineHeight: 1.2,
                }}
              >
                Ready to Sell Your Device?
              </Typography>
              <Typography
                sx={{
                  mt: 1.5,
                  opacity: 0.92,
                  fontSize: { xs: "0.88rem", md: "1rem" },
                  lineHeight: 1.7,
                  maxWidth: "650px",
                  mx: "auto",
                }}
              >
                Get started today and turn your damaged or unused electronics
                into value with a simple and transparent process.
              </Typography>
              <Button
                component={motion.button}
                variant="contained"
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate("/contact")}
                sx={{
                  mt: 3.5,
                  px: { xs: 3.5, md: 4.5 },
                  py: 1.4,
                  borderRadius: "30px",
                  background: "#ffffff",
                  color: BLUE,
                  fontWeight: 800,
                  textTransform: "none",
                  fontSize: "0.95rem",
                  "&:hover": {
                    background: "#f1f6ff",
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