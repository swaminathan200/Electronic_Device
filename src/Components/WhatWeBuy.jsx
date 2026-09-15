import React from "react";
import { Box, Card, CardContent, Container, Typography } from "@mui/material";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import SecurityIcon from "@mui/icons-material/Security";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import SpeedIcon from "@mui/icons-material/Speed";
import { motion } from "framer-motion";

const categories = [
  { title: "Laptops", description: "Broken screens, not powering on, water damage, etc.", image: "/images/whatwhy/laptop.png" },
  { title: "Desktop Computers", description: "Old or faulty desktops, missing parts, not working, etc.", image: "/images/whatwhy/desktop.png" },
  { title: "Monitors", description: "LCD, LED, curved monitors, screen issues, dead pixels, etc.", image: "/images/whatwhy/monitor.png" },
  { title: "Mobiles & Tablets", description: "Cracked screen, water damage, not working, etc.", image: "/images/whatwhy/mobile.png" },
  { title: "Printers", description: "Inkjet, laser printers, not working, paper jam, etc.", image: "/images/whatwhy/printer.png" },
  { title: "HDD / SSD", description: "Internal or external, working or not working.", image: "/images/whatwhy/sdd.png" },
  { title: "Computer Parts", description: "Motherboards, RAM, GPU, CPU, SMPS, etc.", image: "/images/whatwhy/parts.png" },
  { title: "Other Electronics", description: "UPS, projectors, networking devices, and more.", image: "/images/whatwhy/others.png" },
];

const benefits = [
  { title: "Verified Process", text: "Simple and transparent selling process from start to finish.", icon: <VerifiedUserIcon /> },
  { title: "Safe & Secure", text: "Your device and personal information are handled securely.", icon: <SecurityIcon /> },
  { title: "Best Value", text: "Get a fair and competitive price for your electronic device.", icon: <AttachMoneyIcon /> },
  { title: "Quick Payment", text: "Fast evaluation and quick payment after confirmation.", icon: <SpeedIcon /> },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const WhatWeBuy = () => {
  return (
    <Box sx={{ width: "100%", overflow: "hidden" }}>
      {/* HERO */}
      <Box
        component={motion.div}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        sx={{
          width: "100%",
          minHeight: { xs: 180, sm: 220, md: 260 },
          background: "#eaf5fc",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          px: { xs: 2.5, sm: 4, md: 9 },
          py: { xs: 3, sm: 4, md: 5 },
        }}
      >
        {/* LEFT CONTENT */}
        <motion.div variants={fadeUp} style={{ width: "100%" }}>
          <Box
            sx={{
              width: { xs: "55%", sm: "52%", md: "50%" },
              position: "relative",
              zIndex: 3,
              pr: { xs: 2, sm: 4, md: 7 },
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "8px", sm: "11px", md: "13px" },
                fontWeight: 700,
                letterSpacing: "1px",
                color: "#32668e",
                mb: { xs: 0.7, sm: 1, md: 1.2 },
              }}
            >
              OUR CATEGORIES
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "28px", sm: "40px", md: "52px" },
                lineHeight: 1,
                fontWeight: 800,
                color: "#102f57",
                mb: { xs: 1.2, sm: 1.5, md: 1.8 },
                whiteSpace: "nowrap",
              }}
            >
              What We Buy
            </Typography>

            <Typography
              sx={{
                width: "100%",
                maxWidth: { xs: "280px", sm: "430px", md: "500px" },
                fontSize: { xs: "8px", sm: "11px", md: "13px" },
                lineHeight: 1.5,
                color: "#263f58",
                fontWeight: 500,
              }}
            >
              We purchase damaged, broken, and non-working electronic
              devices in any condition. If it's electronic, it all has value.
            </Typography>
          </Box>
        </motion.div>

        {/* HERO IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 70, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          style={{
            position: "absolute",
            width: "36%",
            right: "17%",
            bottom: 0,
            zIndex: 1,
          }}
        >
          <Box
            component="img"
            src="/images/whatwhy/hero.png"
            alt="Electronic Devices"
            sx={{
              width: "100%",
              height: "auto",
              display: "block",
              objectFit: "contain",
            }}
          />
        </motion.div>

        {/* RIGHT TEXT */}
        <motion.div
          initial={{ opacity: 0, y: -25, rotate: -8 }}
          whileInView={{ opacity: 1, y: 0, rotate: -5 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.55 }}
          style={{
            position: "absolute",
            right: "13%",
            top: "30%",
            zIndex: 5,
            width: "15%",
            maxWidth: "160px",
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Comic Sans MS', 'Segoe Print', cursive",
              fontWeight: 800,
              fontStyle: "italic",
              color: "#102f57",
              fontSize: { xs: "10px", sm: "15px", md: "21px" },
              lineHeight: 1.12,
              letterSpacing: { xs: "0.2px", sm: "0.4px", md: "0.7px" },
              textAlign: "center",
              transform: "rotate(-5deg)",
              textShadow: "1px 1px 0 rgba(255,255,255,.9), 2px 3px 6px rgba(16,47,87,.18)",
              whiteSpace: "nowrap",
              position: "relative",
              transition: "all .3s ease",
              "& br": { lineHeight: 1.3 },
              "&::after": {
                content: '""',
                position: "absolute",
                left: "10%",
                right: "10%",
                bottom: "-6px",
                height: { xs: "2px", sm: "3px", md: "4px" },
                background: "#32668e",
                borderRadius: "50%",
                transform: "rotate(-2deg)",
                opacity: 0.75,
              },
              "&:hover": {
                transform: "rotate(-2deg) scale(1.06)",
                color: "#0b4778",
              },
            }}
          >
            Any
            <br />
            Device
            <br />
            <Box component="span" sx={{ color: "#32668e", fontWeight: 900 }}>
              Any Condition
            </Box>
            <br />
            <Box component="span" sx={{ color: "#102f57", fontWeight: 900 }}>
              Any Brand
            </Box>
          </Typography>
        </motion.div>
      </Box>

      {/* CATEGORY CARDS */}
      <Box
        sx={{
          width: "100%",
          backgroundColor: "#f5faff",
          py: { xs: 2.5, sm: 3, md: 4 },
          px: { xs: "12px", sm: "25px", md: "45px", lg: "70px" },
          boxSizing: "border-box",
        }}
      >
        <Box
          component={motion.div}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          sx={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(4, minmax(0, 1fr))",
            },
            gap: { xs: "10px", sm: "15px", md: "20px" },
            boxSizing: "border-box",
          }}
        >
          {categories.map((item, index) => (
            <Box
              key={index}
              component={motion.div}
              initial={{ opacity: 0, y: 35, scale: 0.96 }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -7,
                scale: 1.025,
                transition: { duration: 0.25 },
              }}
              sx={{
                width: "100%",
                height: { xs: "190px", sm: "215px", md: "245px" },
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                borderRadius: "10px",
                backgroundColor: "#fff",
                border: "1px solid #e5edf4",
                boxShadow: "0 2px 8px rgba(0,0,0,.05)",
                overflow: "hidden",
                boxSizing: "border-box",
                cursor: "pointer",
                transition: "box-shadow .3s ease",
                "&:hover": {
                  boxShadow: "0 12px 28px rgba(8,103,232,.13)",
                  "& .category-image": { transform: "scale(1.07)" },
                },
              }}
            >
              {/* IMAGE */}
              <Box
                sx={{
                  width: "100%",
                  height: { xs: "110px", sm: "125px", md: "145px" },
                  minHeight: { xs: "110px", sm: "125px", md: "145px" },
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#fff",
                  p: { xs: "8px", sm: "10px", md: "12px" },
                  boxSizing: "border-box",
                  overflow: "hidden",
                }}
              >
                <Box
                  component="img"
                  src={item.image}
                  alt={item.title}
                  className="category-image"
                  sx={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                    objectFit: "contain",
                    objectPosition: "center",
                    transition: "transform .4s ease",
                    borderRadius: "6px",
                  }}
                />
              </Box>

              {/* CONTENT */}
              <CardContent
                sx={{
                  flex: 1,
                  width: "100%",
                  p: { xs: 1, sm: 1.3, md: 1.5 },
                  boxSizing: "border-box",
                  overflow: "hidden",
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: "9px", sm: "11px", md: "13px" },
                    fontWeight: 700,
                    color: "#182b3e",
                    lineHeight: 1.3,
                    mb: 0.5,
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: "6.5px", sm: "8px", md: "9px" },
                    color: "#61758a",
                    lineHeight: 1.4,
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {item.description}
                </Typography>
              </CardContent>
            </Box>
          ))}
        </Box>
      </Box>

      {/* WHY CHOOSE US */}
      <Box
        sx={{
          width: "100%",
          py: { xs: 6, sm: 8, md: 10 },
          backgroundColor: "#eef8ff",
        }}
      >
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <Box
              sx={{
                textAlign: "center",
                mb: { xs: 4, sm: 5, md: 6 },
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "9px", sm: "10px", md: "11px" },
                  fontWeight: 800,
                  letterSpacing: "1px",
                  color: "#0867e8",
                  mb: 1,
                }}
              >
                WHY CHOOSE US
              </Typography>

              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: "28px", sm: "36px", md: "44px" },
                  fontWeight: 800,
                  color: "#102542",
                  mb: 1,
                }}
              >
                Why Sell To Us?
              </Typography>

              <Typography
                sx={{
                  maxWidth: "600px",
                  mx: "auto",
                  fontSize: { xs: "10px", sm: "11px", md: "13px" },
                  lineHeight: 1.7,
                  color: "#60758a",
                }}
              >
                We make selling your old electronics simple, secure, and
                rewarding.
              </Typography>
            </Box>
          </motion.div>

          {/* BENEFITS */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
              },
              gap: { xs: 2, sm: 3, md: 3 },
            }}
          >
            {benefits.map((benefit, index) => (
              <Box
                key={benefit.title}
                component={motion.div}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.025,
                  transition: { duration: 0.25 },
                }}
                sx={{
                  backgroundColor: "#fff",
                  borderRadius: "18px",
                  p: { xs: 2.5, sm: 3, md: 3.5 },
                  border: "1px solid #dcecf8",
                  textAlign: "center",
                  transition: "box-shadow .3s ease",
                  "&:hover": {
                    boxShadow: "0 15px 35px rgba(8,103,232,.12)",
                  },
                }}
              >
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.1 }}
                  transition={{ duration: 0.25 }}
                >
                  <Box
                    sx={{
                      width: { xs: 48, sm: 52, md: 56 },
                      height: { xs: 48, sm: 52, md: 56 },
                      mx: "auto",
                      mb: 2,
                      borderRadius: "50%",
                      backgroundColor: "#e1f1ff",
                      color: "#0867e8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      "& svg": {
                        fontSize: { xs: 23, sm: 25, md: 27 },
                      },
                    }}
                  >
                    {benefit.icon}
                  </Box>
                </motion.div>

                <Typography
                  sx={{
                    fontSize: { xs: "14px", sm: "15px", md: "16px" },
                    fontWeight: 800,
                    color: "#102542",
                    mb: 1,
                  }}
                >
                  {benefit.title}
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: "9px", sm: "10px", md: "11px" },
                    lineHeight: 1.6,
                    color: "#60758a",
                  }}
                >
                  {benefit.text}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default WhatWeBuy;