import React from "react";
import { Box, Container, Typography } from "@mui/material";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import ThumbUpAltOutlinedIcon from "@mui/icons-material/ThumbUpAltOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { motion } from "framer-motion";
import HowItWork from "./HowItWork";
import WhatWeBuy from "./WhatWeBuy";
import Condition from "./Condition";
import About from "./About";
import Contact from "./Contact";

const Home = () => {
  const features = [
    { icon: <VerifiedUserOutlinedIcon />, text: "Fair Value" },
    { icon: <VerifiedUserOutlinedIcon />, text: "Hassle-Free" },
    { icon: <SpaOutlinedIcon />, text: "Eco-Friendly" },
  ];

  const stats = [
    { icon: <DevicesOutlinedIcon />, number: "10K+", text: "Devices Collected" },
    { icon: <ThumbUpAltOutlinedIcon />, number: "5K+", text: "Happy Customers" },
    { icon: <WorkspacePremiumOutlinedIcon />, number: "90%+", text: "Devices Reused" },
    { icon: <LocationOnOutlinedIcon />, number: "100+", text: "Cities Served" },
  ];

  const devices = [
    { image: "/images/home/Laptops.png", title: "Laptops" },
    { image: "/images/home/Desktops.png", title: "Desktops" },
    { image: "/images/home/Monitors.png", title: "Monitors" },
    { image: "/images/home/Mobiles.png", title: "Mobiles" },
    { image: "/images/home/Printers.png", title: "Printers" },
    { image: "/images/home/Hdd.png", title: "HDD / SSD" },
    {
      image: "/images/home/Parts.png",
      title: (
        <>
          Computer
          <br />
          Parts
        </>
      ),
    },
    {
      image: "/images/home/others.png",
      title: (
        <>
          Other
          <br />
          Electronics
        </>
      ),
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 },
    },
  };

  return (
    <>
      <Box sx={{ width: "100%", overflow: "hidden", backgroundColor: "#fff" }}>
        {/* HERO */}
        <Box
          component={motion.div}
          initial="hidden"
          animate="visible"
          sx={{
            width: "100%",
            minHeight: {
              xs: "500px",
              sm: "430px",
              md: "360px",
              lg: "400px",
            },
            backgroundColor: "#eef8ff",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Container
            maxWidth={false}
            disableGutters
            sx={{ width: "100%", height: "100%", position: "relative" }}
          >
            <Box
              sx={{
                minHeight: {
                  xs: "500px",
                  sm: "430px",
                  md: "360px",
                  lg: "400px",
                },
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: { xs: "flex-start", sm: "center" },
                position: "relative",
              }}
            >
              {/* LEFT CONTENT */}
              <Box
                sx={{
                  width: { xs: "100%", sm: "65%", md: "63%", lg: "60%" },
                  position: "relative",
                  zIndex: 5,
                  pl: { xs: 2.5, sm: 4, md: 6, lg: 10 },
                  pr: { xs: 2.5, sm: 2, md: 2, lg: 0 },
                  pt: { xs: 2, sm: 0 },
                  boxSizing: "border-box",
                }}
              >
                <motion.div variants={fadeUp}>
                  <Typography
                    sx={{
                      fontSize: { xs: "12px", sm: "11px", md: "12px" },
                      fontWeight: 700,
                      color: "#3d6c8e",
                      letterSpacing: "1px",
                      mb: { xs: 1.2, sm: 1.8 },
                      whiteSpace: "nowrap",
                    }}
                  >
                    BUY&nbsp; • &nbsp;RECYCLE&nbsp; • &nbsp;REUSE
                  </Typography>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <Typography
                    component="h1"
                    sx={{
                      fontSize: {
                        xs: "41px",
                        sm: "50px",
                        md: "59px",
                        lg: "65px",
                      },
                      fontWeight: 800,
                      lineHeight: 0.98,
                      letterSpacing: {
                        xs: "-2px",
                        sm: "-2.5px",
                        md: "-3px",
                      },
                      color: "#102542",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Old Devices.
                  </Typography>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <Typography
                    component="h2"
                    sx={{
                      fontSize: {
                        xs: "41px",
                        sm: "50px",
                        md: "59px",
                        lg: "65px",
                      },
                      fontWeight: 800,
                      lineHeight: 1,
                      letterSpacing: {
                        xs: "-2px",
                        sm: "-2.5px",
                        md: "-3px",
                      },
                      color: "#0867e8",
                      mb: { xs: 1.8, sm: 2.8 },
                      whiteSpace: "nowrap",
                    }}
                  >
                    New Impact.
                  </Typography>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <Typography
                    sx={{
                      fontSize: {
                        xs: "14px",
                        sm: "13px",
                        md: "14px",
                        lg: "15px",
                      },
                      lineHeight: 1.55,
                      color: "#50677d",
                      maxWidth: {
                        xs: "100%",
                        sm: "500px",
                        md: "560px",
                        lg: "590px",
                      },
                      mb: { xs: 0, sm: 3 },
                    }}
                  >
                    We buy damaged, broken and non-working electronic devices
                    and give them a second life. Safe for you. Better for the
                    planet.
                  </Typography>
                </motion.div>

                <motion.div
                  variants={stagger}
                  initial="hidden"
                  animate="visible"
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: { xs: 1.5, sm: 3.5, md: 4 },
                      flexWrap: "wrap",
                      maxWidth: { xs: "100%", sm: "600px" },
                    }}
                  >
                    {features.map((feature) => (
                      <motion.div
                        key={feature.text}
                        variants={fadeUp}
                        whileHover={{ y: -4, scale: 1.04 }}
                        transition={{ duration: 0.25 }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.9,
                            flexShrink: 0,
                          }}
                        >
                          <Box
                            sx={{
                              width: { xs: 30, md: 30 },
                              height: { xs: 30, md: 30 },
                              borderRadius: "50%",
                              backgroundColor: "#e2f3ff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "#0874ca",
                              flexShrink: 0,
                              "& svg": {
                                fontSize: { xs: 17, md: 17 },
                              },
                            }}
                          >
                            {feature.icon}
                          </Box>

                          <Typography
                            sx={{
                              fontSize: {
                                xs: "12px",
                                sm: "11px",
                                md: "12px",
                              },
                              fontWeight: 700,
                              color: "#30465c",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {feature.text}
                          </Typography>
                        </Box>
                      </motion.div>
                    ))}
                  </Box>
                </motion.div>
              </Box>

              {/* DESKTOP HERO IMAGE */}
              <motion.div
                initial={{ opacity: 0, x: 80, scale: 1.03 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 1, delay: 0.25 }}
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  bottom: 0,
                  width: "52%",
                  zIndex: 2,
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: "100%",
                    display: { xs: "none", sm: "block" },
                    backgroundImage: `
                      linear-gradient(
                        90deg,
                        #eef8ff 0%,
                        rgba(238,248,255,0.98) 6%,
                        rgba(238,248,255,0.85) 13%,
                        rgba(238,248,255,0.55) 21%,
                        rgba(238,248,255,0.25) 30%,
                        rgba(238,248,255,0) 42%
                      ),
                      url("/images/home/hero.png")
                    `,
                    backgroundSize: "100% 100%, cover",
                    backgroundPosition: "left center, right center",
                    backgroundRepeat: "no-repeat",
                  }}
                />
              </motion.div>

              {/* RIGHT TEXT */}
              <motion.div
                initial={{ opacity: 0, y: -25, rotate: -5 }}
                animate={{ opacity: 1, y: 0, rotate: -5 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                style={{
                  position: "absolute",
                  right: "25px",
                  top: "48px",
                  zIndex: 10,
                }}
              >
                <Box
                  sx={{
                    display: { xs: "none", sm: "block" },
                    px: 1.5,
                    py: 1,
                    borderRadius: "12px",
                    background: `
                      linear-gradient(
                        90deg,
                        rgba(255,255,255,0.95) 0%,
                        rgba(255,255,255,0.78) 45%,
                        rgba(255,255,255,0.25) 80%,
                        rgba(255,255,255,0) 100%
                      )
                    `,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: { sm: "13px", md: "15px", lg: "16px" },
                      fontWeight: 700,
                      fontStyle: "italic",
                      lineHeight: 1.08,
                      color: "#17263c",
                      textAlign: "center",
                      whiteSpace: "nowrap",
                      textShadow: "0 1px 2px rgba(255,255,255,0.7)",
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
                </Box>
              </motion.div>

              {/* MOBILE IMAGE */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.45 }}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                }}
              >
                <Box
                  sx={{
                    display: { xs: "block", sm: "none" },
                    width: "100%",
                    height: "220px",
                    backgroundImage: `
                      linear-gradient(
                        180deg,
                        #eef8ff 0%,
                        rgba(238,248,255,0.85) 15%,
                        rgba(238,248,255,0) 45%
                      ),
                      url("/images/home/hero.png")
                    `,
                    backgroundSize: "100% 100%, contain",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center top, center bottom",
                  }}
                />
              </motion.div>
            </Box>
          </Container>
        </Box>

        {/* STATS */}
        <Box sx={{ width: "100%", backgroundColor: "#fff" }}>
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            sx={{
              width: "100%",
              backgroundColor: "#eef8ff",
              py: { xs: 2.5, sm: 3, md: 3.5 },
            }}
          >
            <Container
              maxWidth="lg"
              sx={{ px: { xs: 2, sm: 3, md: 4 } }}
            >
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "repeat(2, 1fr)",
                    sm: "repeat(4, 1fr)",
                  },
                  columnGap: { xs: 1.5, sm: 3, md: 5 },
                  rowGap: { xs: 2.5, sm: 0 },
                  alignItems: "center",
                }}
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.12,
                    }}
                    whileHover={{ y: -4 }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: {
                          xs: "center",
                          sm: "flex-start",
                        },
                        gap: { xs: 0.8, sm: 1, md: 1.2 },
                        "&:not(:last-child)::after": {
                          content: '""',
                          position: "absolute",
                          right: 0,
                          top: "50%",
                          transform: "translateY(-50%)",
                          width: "1px",
                          height: "32px",
                          backgroundColor: "#cfe3f5",
                          display: { xs: "none", sm: "block" },
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: { xs: 34, sm: 34, md: 38 },
                          height: { xs: 34, sm: 34, md: 38 },
                          borderRadius: "50%",
                          backgroundColor: "#e1f1ff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#0867e8",
                          flexShrink: 0,
                          "& svg": {
                            fontSize: { xs: 18, sm: 18, md: 20 },
                          },
                        }}
                      >
                        {stat.icon}
                      </Box>

                      <Box>
                        <Typography
                          sx={{
                            fontSize: {
                              xs: "18px",
                              sm: "18px",
                              md: "21px",
                            },
                            fontWeight: 800,
                            lineHeight: 1,
                            color: "#102542",
                          }}
                        >
                          {stat.number}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: {
                              xs: "10px",
                              sm: "8px",
                              md: "9px",
                            },
                            fontWeight: 600,
                            color: "#50677d",
                            mt: 0.4,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {stat.text}
                        </Typography>
                      </Box>
                    </Box>
                  </motion.div>
                ))}
              </Box>
            </Container>
          </Box>

          {/* DEVICES */}
          <Box
            sx={{
              width: "100%",
              backgroundColor: "#fff",
              py: { xs: 4, sm: 5, md: 6 },
            }}
          >
            <Container
              maxWidth={false}
              disableGutters
              sx={{
                width: "100%",
                px: { xs: 1.5, sm: 2, md: 3, lg: 10 },
                boxSizing: "border-box",
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7 }}
              >
                <Typography
                  component="h2"
                  sx={{
                    textAlign: "center",
                    fontSize: {
                      xs: "21px",
                      sm: "23px",
                      md: "26px",
                    },
                    fontWeight: 800,
                    color: "#102542",
                    mb: { xs: 3, sm: 4, md: 4.5 },
                  }}
                >
                  We Buy a Wide Range of Devices
                </Typography>
              </motion.div>

              <Box
                component={motion.div}
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "repeat(2, minmax(0, 1fr))",
                    sm: "repeat(4, minmax(0, 1fr))",
                    md: "repeat(4, minmax(0, 1fr))",
                    lg: "repeat(8, minmax(0, 1fr))",
                  },
                  columnGap: {
                    xs: "16px",
                    sm: "20px",
                    md: "24px",
                    lg: "22px",
                  },
                  rowGap: {
                    xs: "22px",
                    sm: "26px",
                    md: "30px",
                    lg: "0px",
                  },
                  width: "100%",
                }}
              >
                {devices.map((device, index) => (
                  <Box
                    component={motion.div}
                    key={index}
                    variants={fadeUp}
                    whileHover={{
                      y: -8,
                      scale: 1.025,
                      transition: { duration: 0.25 },
                    }}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      minWidth: 0,
                      background: `
                        linear-gradient(
                          145deg,
                          #f4fbff 0%,
                          #e8f5ff 55%,
                          #f9fcff 100%
                        )
                      `,
                      border: "1px solid #d5ebfa",
                      borderRadius: {
                        xs: "15px",
                        sm: "17px",
                        md: "19px",
                      },
                      px: { xs: 1, sm: 1.2, md: 1.5 },
                      py: { xs: 2, sm: 2.5, md: 3 },
                      minHeight: {
                        xs: "140px",
                        sm: "160px",
                        md: "175px",
                      },
                      boxSizing: "border-box",
                      boxShadow: "0 6px 20px rgba(8,103,232,0.06)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        borderColor: "#b5dcf5",
                        boxShadow: "0 14px 30px rgba(8,103,232,0.14)",
                        background: `
                          linear-gradient(
                            145deg,
                            #ffffff 0%,
                            #eaf6ff 55%,
                            #f4fbff 100%
                          )
                        `,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: "100%",
                        height: { xs: 70, sm: 82, md: 90 },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: { xs: 1, sm: 1.2, md: 1.5 },
                      }}
                    >
                      <Box
                        component="img"
                        src={device.image}
                        alt={
                          typeof device.title === "string"
                            ? device.title
                            : "Electronic Device"
                        }
                        sx={{
                          width: {
                            xs: "58px",
                            sm: "70px",
                            md: "78px",
                          },
                          height: {
                            xs: "58px",
                            sm: "70px",
                            md: "78px",
                          },
                          objectFit: "contain",
                          display: "block",
                          transition: "transform 0.35s ease",
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontSize: {
                          xs: "11px",
                          sm: "10px",
                          md: "11px",
                        },
                        fontWeight: 700,
                        lineHeight: 1.3,
                        color: "#102542",
                        textAlign: "center",
                        minHeight: {
                          xs: "24px",
                          sm: "27px",
                          md: "30px",
                        },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "100%",
                      }}
                    >
                      {device.title}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Container>
          </Box>
        </Box>
      </Box>

      <WhatWeBuy />
      <Condition />
      <HowItWork />
      <About />
      <Contact />
    </>
  );
};

export default Home;