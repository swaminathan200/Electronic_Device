import React from "react";
import { Box, Typography, Stack, useMediaQuery, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import SecurityIcon from "@mui/icons-material/Security";
import EcoIcon from "@mui/icons-material/EnergySavingsLeaf";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import Weaccept from "./Weaccept";

const ORANGE = "#ff7a00";
const BLUE = "#0867e8";

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const featureContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.25 },
  },
};

const featureItem = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const Condition = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <>
      <Box
        sx={{
          width: "100%",
          minHeight: { xs: "auto", sm: "380px", md: "360px", lg: "380px" },
          overflow: "hidden",
          position: "relative",
          background:
            "linear-gradient(105deg, #f5fbff 0%, #eaf5ff 55%, #dceeff 100%)",
        }}
      >
        {/* Animated Background Circles */}
        <Box
          component={motion.div}
          animate={{
            x: [0, 20, 0],
            y: [0, -15, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          sx={{
            position: "absolute",
            width: { xs: 220, sm: 280, md: 360 },
            height: { xs: 220, sm: 280, md: 360 },
            borderRadius: "50%",
            background: "rgba(91, 171, 255, 0.12)",
            left: { xs: -120, sm: -110, md: -130 },
            bottom: { xs: -120, sm: -140, md: -190 },
          }}
        />

        <Box
          component={motion.div}
          animate={{
            x: [0, -25, 0],
            y: [0, 20, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          sx={{
            position: "absolute",
            width: { xs: 280, sm: 360, md: 480 },
            height: { xs: 280, sm: 360, md: 480 },
            borderRadius: "50%",
            background: "rgba(77, 157, 245, 0.08)",
            right: { xs: -150, sm: -120, md: -100 },
            top: { xs: -200, sm: -220, md: -280 },
          }}
        />

        <Box
          component={motion.div}
          animate={{
            x: [0, -15, 0],
            y: [0, -20, 0],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          sx={{
            position: "absolute",
            width: { xs: 160, sm: 190, md: 230 },
            height: { xs: 160, sm: 190, md: 230 },
            borderRadius: "50%",
            background: "rgba(83, 165, 247, 0.12)",
            right: { xs: 10, sm: 80, md: 220 },
            bottom: { xs: -120, sm: -120, md: -120 },
          }}
        />

        {/* Main Content */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            mx: "auto",
            minHeight: { xs: "auto", sm: "380px", md: "360px", lg: "380px" },
            px: { xs: 3, sm: 5, md: 6, lg: 10 },
            py: { xs: 5, sm: 6, md: 5, lg: 5.5 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 5, md: 4 },
            boxSizing: "border-box",
          }}
        >
          {/* Left Content */}
          <Box
            component={motion.div}
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            sx={{
              width: { xs: "100%", md: "53%" },
              textAlign: "left",
            }}
          >
            {/* Small Heading */}
            <Typography
              component={motion.p}
              variants={fadeUp}
              sx={{
                fontSize: { xs: "12px", sm: "13px", md: "14px" },
                fontWeight: 800,
                letterSpacing: "1.5px",
                color: "#1164a5",
                mb: { xs: 1.8, sm: 2, md: 2.2 },
                textTransform: "uppercase",
              }}
            >
              ANY CONDITION. ANY POSSIBILITY.
            </Typography>

            {/* Main Heading */}
            <Typography
              component="h2"
              sx={{
                fontSize: {
                  xs: "36px",
                  sm: "46px",
                  md: "52px",
                  lg: "56px",
                },
                lineHeight: 1.05,
                fontWeight: 800,
                letterSpacing: "-2px",
                color: "#10284a",
                mb: { xs: 2.2, sm: 2.5, md: 2.8 },
              }}
            >
              <Box
                component={motion.span}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                sx={{ display: "inline-block" }}
              >
                Conditions{" "}
              </Box>

              <Box
                component={motion.span}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                sx={{ color: BLUE, display: "inline-block" }}
              >
                We Accept
              </Box>
            </Typography>

            {/* Description */}
            <Typography
              sx={{
                color: "#243b5a",
                fontSize: {
                  xs: "13px",
                  sm: "14px",
                  md: "15px",
                  lg: "16px",
                },
                lineHeight: 1.65,
                maxWidth: { xs: "100%", sm: "560px", md: "600px" },
                mb: { xs: 4, sm: 4.5, md: 4 },
              }}
            >
              Broken, damaged or non-working? It may still have value.
              <br />
              We accept electronic devices in almost any condition.
            </Typography>

            {/* Features */}
            <Stack
              component={motion.div}
              variants={featureContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              direction="row"
              spacing={{ xs: 2.5, sm: 3, md: 4 }}
              flexWrap="wrap"
              useFlexGap
              sx={{
                alignItems: "center",
                rowGap: { xs: 2, sm: 2.5, md: 2 },
              }}
            >
              {/* Safe & Secure */}
              <Stack
                component={motion.div}
                variants={featureItem}
                direction="row"
                spacing={1}
                alignItems="center"
                whileHover={{ scale: 1.06, y: -3 }}
                transition={{ duration: 0.25 }}
                sx={{ cursor: "default" }}
              >
                <SecurityIcon
                  sx={{
                    fontSize: { xs: 22, sm: 24, md: 26 },
                    color: BLUE,
                  }}
                />
                <Typography
                  sx={{
                    fontSize: { xs: "10px", sm: "12px", md: "13px" },
                    fontWeight: 700,
                    color: "#172d4b",
                    whiteSpace: "nowrap",
                  }}
                >
                  Safe & Secure
                </Typography>
              </Stack>

              {/* Eco Friendly */}
              <Stack
                component={motion.div}
                variants={featureItem}
                direction="row"
                spacing={1}
                alignItems="center"
                whileHover={{ scale: 1.06, y: -3 }}
                transition={{ duration: 0.25 }}
                sx={{ cursor: "default" }}
              >
                <EcoIcon
                  sx={{
                    fontSize: { xs: 23, sm: 25, md: 27 },
                    color: BLUE,
                  }}
                />
                <Typography
                  sx={{
                    fontSize: { xs: "10px", sm: "12px", md: "13px" },
                    fontWeight: 700,
                    color: "#172d4b",
                    whiteSpace: "nowrap",
                  }}
                >
                  Eco-Friendly
                </Typography>
              </Stack>

              {/* Second Life */}
              <Stack
                component={motion.div}
                variants={featureItem}
                direction="row"
                spacing={1}
                alignItems="center"
                whileHover={{ scale: 1.06, y: -3 }}
                transition={{ duration: 0.25 }}
                sx={{ cursor: "default" }}
              >
                <AutorenewIcon
                  sx={{
                    fontSize: { xs: 23, sm: 25, md: 27 },
                    color: BLUE,
                  }}
                />
                <Typography
                  sx={{
                    fontSize: { xs: "10px", sm: "12px", md: "13px" },
                    fontWeight: 700,
                    color: "#172d4b",
                    whiteSpace: "nowrap",
                  }}
                >
                  Give Devices a Second Life
                </Typography>
              </Stack>
            </Stack>
          </Box>

          {/* Right Quotes - Desktop */}
          {!isMobile && (
            <Box
              component={motion.div}
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              sx={{
                width: "45%",
                minHeight: "280px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-evenly",
                position: "relative",
                pt: 1,
                gap: 5,
              }}
            >
              {/* Quote 1 */}
              <Box
                component={motion.div}
                initial={{ opacity: 0, rotate: -15, scale: 0.8 }}
                whileInView={{ opacity: 1, rotate: -5, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.25 }}
                whileHover={{
                  y: -8,
                  rotate: -2,
                  scale: 1.04,
                }}
                sx={{
                  width: "180px",
                  position: "relative",
                  mt: -2,
                  cursor: "default",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Comic Sans MS', 'Segoe Print', cursive",
                    fontSize: {
                      sm: "30px",
                      md: "34px",
                      lg: "38px",
                    },
                    lineHeight: 1.05,
                    fontWeight: 500,
                    color: "#111b2d",
                  }}
                >
                  Still
                  <br />
                  Valuable
                  <br />
                  Always
                </Typography>

                <Box
                  component={motion.div}
                  initial={{ width: 0 }}
                  whileInView={{ width: "95px" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.8 }}
                  sx={{
                    height: "3px",
                    background: BLUE,
                    mt: 1.5,
                    ml: 1,
                    transform: "rotate(-7deg)",
                  }}
                />
              </Box>

              {/* Quote 2 */}
              <Box
                component={motion.div}
                initial={{ opacity: 0, rotate: 15, scale: 0.8 }}
                whileInView={{ opacity: 1, rotate: 3, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                whileHover={{
                  y: -8,
                  rotate: 6,
                  scale: 1.04,
                }}
                sx={{
                  width: "190px",
                  mt: 3,
                  cursor: "default",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Comic Sans MS', 'Segoe Print', cursive",
                    fontSize: {
                      sm: "27px",
                      md: "31px",
                      lg: "34px",
                    },
                    lineHeight: 1.1,
                    fontWeight: 500,
                    color: "#111b2d",
                  }}
                >
                  Don't
                  <br />
                  Throw Away
                  <br />
                  Upgrade
                  <br />
                  Tomorrow
                </Typography>

                <Box
                  component={motion.div}
                  initial={{ width: 0 }}
                  whileInView={{ width: "80px" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 1 }}
                  sx={{
                    height: "3px",
                    background: BLUE,
                    mt: 1.5,
                    ml: 3,
                    transform: "rotate(-8deg)",
                  }}
                />
              </Box>
            </Box>
          )}
        </Box>
      </Box>

      <Weaccept />
    </>
  );
};

export default Condition;