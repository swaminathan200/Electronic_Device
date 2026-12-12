
import React from "react";

import {
  Box,
  Container,
  Typography,
  Button,
} from "@mui/material";

import RecyclingOutlinedIcon from "@mui/icons-material/RecyclingOutlined";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import EnergySavingsLeafOutlinedIcon from "@mui/icons-material/EnergySavingsLeafOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";

import { motion } from "framer-motion";

import WhatWeBuy from "./WhatWeBuy";

import HowItWork from "./HowItWork";
import About from "./About";
import Contact from "./Contact";
import Product from "./Product";
import Weaccept from "./Weaccept";
const Home = () => {
  // STATISTICS DATA
  const stats = [
    {
      number: "10K+",
      label: "Electronic Devices Collected",
      icon: <DevicesOutlinedIcon />,
    },
    {
      number: "5K+",
      label: "Satisfied Customers",
      icon: <HandshakeOutlinedIcon />,
    },
    {
      number: "90%+",
      label: "Devices Reused",
      icon: <RecyclingOutlinedIcon />,
    },
    {
      number: "100+",
      label: "Cities Covered",
      icon: <TrendingUpOutlinedIcon />,
    },
  ];

  // ANIMATION
  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        overflowX: "hidden",
        background: "#ffffff",
        boxSizing: "border-box",

        "& *, & *::before, & *::after": {
          boxSizing: "border-box",
        },
      }}
    >
      {/* ================= HERO SECTION ================= */}

      <Box
        sx={{
          position: "relative",
          width: "100%",
          minHeight: {
            xs: "auto",
            lg: "680px",
          },
          display: "flex",
          alignItems: "center",
          background: "#071b15",
          overflow: "hidden",
          py: {
            xs: 5,
            sm: 6,
            md: 7,
            lg: 0,
          },
        }}
      >
        {/* BACKGROUND VIDEO */}

        <Box
          component="video"
          autoPlay
          loop
          muted
          playsInline
          src="/images/home/chipvedio.mp4"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        />

        {/* VIDEO OVERLAY */}

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: `
              linear-gradient(
                90deg,
                rgba(4, 22, 15, 0.5) 0%,
                rgba(4, 22, 15, 0.51) 50%,
                rgba(4, 22, 15, 0.56) 100%
              )
            `,
            zIndex: 1,
          }}
        />

        {/* HERO CONTENT CONTAINER */}

        <Container
          maxWidth="xl"
          sx={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            px: {
              xs: 2,
              sm: 3,
              md: 4,
              lg: 5,
            },
            py: {
              xs: 2,
              sm: 3,
              lg: 7,
            },
          }}
        >
          {/* RESPONSIVE TWO COLUMN LAYOUT */}

          <Box
            sx={{
              display: "grid",

              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                lg: "minmax(0, 1fr) minmax(340px, 430px)",
              },

              alignItems: "center",

              gap: {
                xs: 5,
                sm: 5,
                md: 6,
                lg: 7,
              },

              width: "100%",
            }}
          >
            {/* ================= LEFT CONTENT ================= */}

            <Box
              sx={{
                width: "100%",
                maxWidth: {
                  xs: "100%",
                  lg: "720px",
                },
              }}
            >
              <motion.div
                variants={stagger}
                initial="hidden"
                animate="visible"
              >
                {/* TOP LABEL */}

                <motion.div variants={fadeUp}>
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 1,
                      px: 2,
                      py: 1,
                      borderRadius: "30px",
                      border: "1px solid rgba(131,255,156,0.3)",
                      background: "rgba(131,255,156,0.08)",
                      mb: 3,
                    }}
                  >
                    <RecyclingOutlinedIcon
                      sx={{
                        color: "#83ff9c",
                        fontSize: 19,
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: {
                          xs: "9px",
                          sm: "10px",
                          md: "11px",
                        },
                        letterSpacing: {
                          xs: "1px",
                          sm: "1.5px",
                          md: "2px",
                        },
                        color: "#a5ffb7",
                        fontWeight: 600,
                      }}
                    >
                      SUSTAINABLE ELECTRONICS SOLUTIONS
                    </Typography>
                  </Box>
                </motion.div>

                {/* MAIN HEADING */}

                <motion.div variants={fadeUp}>
                  <Typography
                    component="h1"
                    sx={{
                      fontSize: {
                        xs: "clamp(35px, 9vw, 44px)",
                        sm: "clamp(48px, 7vw, 60px)",
                        md: "68px",
                        lg: "70px",
                        xl: "80px",
                      },
                      fontWeight: 600,
                      lineHeight: 1.12,
                      letterSpacing: {
                        xs: "-1px",
                        sm: "-1.5px",
                        md: "-2px",
                      },
                      overflowWrap: "break-word",
                      color: "#ffffff",
                    }}
                  >
                    Give Your Old Tech

                    <Box
                      component="span"
                      sx={{
                        display: "block",
                        color: "#83ff9c",
                      }}
                    >
                      A New Purpose.
                    </Box>
                  </Typography>
                </motion.div>

                {/* DESCRIPTION */}

                <motion.div variants={fadeUp}>
                  <Typography
                    sx={{
                      mt: {
                        xs: 2,
                        sm: 3,
                      },
                      maxWidth: "610px",
                      fontSize: {
                        xs: "13px",
                        sm: "14px",
                        md: "16px",
                      },
                      lineHeight: 1.9,
                      color: "rgba(255,255,255,0.72)",
                      fontWeight: 400,
                    }}
                  >
                    Every unused electronic device has the potential
                    for a second life. We help individuals and businesses
                    sell, reuse and recycle old, damaged and unwanted
                    electronics through a simple and responsible process.
                  </Typography>
                </motion.div>

                {/* BUTTONS */}

                <motion.div variants={fadeUp}>
                  <Box
                    sx={{
                      display: "flex",

                      flexDirection: {
                        xs: "column",
                        sm: "row",
                      },

                      alignItems: {
                        xs: "stretch",
                        sm: "center",
                      },

                      flexWrap: "wrap",
                      gap: 1.5,

                      mt: {
                        xs: 3,
                        sm: 4,
                      },

                      width: {
                        xs: "100%",
                        sm: "auto",
                      },
                    }}
                  >
                    <Button
                      href="/product"
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                        px: { xs: 2.5, sm: 3.5 },
                        py: 1.5,
                        width: { xs: "100%", sm: "auto" },
                        borderRadius: "7px",
                        background: "#83ff9c",
                        color: "#10251b",
                        fontSize: "14px",
                        fontWeight: 700,
                        textTransform: "none",
                        transition: "0.3s",

                        "&:hover": {
                          background: "#6de98a",
                          transform: "translateY(-3px)",
                          boxShadow: "0 8px 20px rgba(131,255,156,0.3)",
                        },
                      }}
                    >
                      Explore Devices
                    </Button>

                    <Button
                      href="/how-it-works"
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                        px: {
                          xs: 2.5,
                          sm: 3.5,
                        },
                        py: 1.5,

                        width: {
                          xs: "100%",
                          sm: "auto",
                        },

                        borderRadius: "7px",
                        border: "1px solid rgba(255,255,255,0.35)",
                        color: "#ffffff",
                        fontSize: "14px",
                        fontWeight: 500,
                        textTransform: "none",

                        "&:hover": {
                          borderColor: "#83ff9c",
                          color: "#83ff9c",
                          background: "rgba(131,255,156,0.06)",
                        },
                      }}
                    >
                      How It Works
                    </Button>
                  </Box>
                </motion.div>

                {/* TRUST POINTS */}

                <motion.div variants={fadeUp}>
                  <Box
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",

                      gap: {
                        xs: 1.5,
                        sm: 2.5,
                        md: 3.5,
                      },

                      mt: {
                        xs: 3.5,
                        sm: 5,
                      },
                    }}
                  >
                    {[
                      "Fair Pricing",
                      "Secure Handling",
                      "Eco Friendly",
                    ].map((item) => (
                      <Box
                        key={item}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        <VerifiedUserOutlinedIcon
                          sx={{
                            fontSize: 17,
                            color: "#83ff9c",
                          }}
                        />

                        <Typography
                          sx={{
                            color: "#ffffff",
                            fontSize: "12px",
                            fontWeight: 500,
                          }}
                        >
                          {item}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </motion.div>
              </motion.div>
            </Box>

            {/* ================= RIGHT CONTENT ================= */}

            <Box
              component={motion.div}
              initial={{
                opacity: 0,
                y: 35,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.9,
                delay: 0.2,
              }}
              sx={{
                width: "100%",
                maxWidth: "430px",
                justifySelf: {
                  xs: "center",
                  lg: "end",
                },

                alignSelf: "center",

                p: {
                  xs: 2,
                  sm: 3,
                  md: 3.5,
                },

                borderRadius: "22px",
                textAlign: "center",

                background: "rgba(255,255,255,0.09)",
                border: "1px solid rgba(255,255,255,0.18)",

                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",

                boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
              }}
            >
              {/* TOP ICON */}

              <Box
                sx={{
                  width: 65,
                  height: 65,
                  mx: "auto",
                  mb: 2,
                  borderRadius: "50%",

                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",

                  background: "rgba(131,255,156,0.12)",
                  border: "1px solid rgba(131,255,156,0.25)",
                }}
              >
                <RecyclingOutlinedIcon
                  sx={{
                    fontSize: 35,
                    color: "#83ff9c",
                  }}
                />
              </Box>

              {/* CARD HEADING */}

              <Typography
                sx={{
                  color: "#83ff9c",
                  fontSize: {
                    xs: "10px",
                    sm: "11px",
                  },
                  fontWeight: 700,
                  letterSpacing: "2.5px",
                  mb: 1.5,
                }}
              >
                SMART ELECTRONIC RECYCLING
              </Typography>

              <Typography
                sx={{
                  color: "#ffffff",
                  fontSize: {
                    xs: "25px",
                    sm: "28px",
                    md: "30px",
                  },
                  fontWeight: 700,
                  lineHeight: 1.3,
                  mb: 1.5,
                }}
              >
                Give Electronics

                <Box
                  component="span"
                  sx={{
                    display: "block",
                    color: "#83ff9c",
                  }}
                >
                  A Second Life.
                </Box>
              </Typography>

              {/* CARD DESCRIPTION */}

              <Typography
                sx={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: {
                    xs: "12px",
                    sm: "13px",
                  },
                  lineHeight: 1.9,
                  maxWidth: "330px",
                  mx: "auto",
                  mb: 3,
                }}
              >
                Your old electronics still have value. Reuse,
                recover and recycle unwanted devices to create
                a cleaner and more sustainable future.
              </Typography>

              {/* DIVIDER */}

              <Box
                sx={{
                  width: "55px",
                  height: "3px",
                  borderRadius: "10px",
                  background: "#83ff9c",
                  mx: "auto",
                  mb: 3,
                }}
              />

              {/* STATISTICS CARDS */}

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: {
                    xs: 1.2,
                    sm: 1.5,
                  },
                }}
              >
                {[
                  {
                    icon: <DevicesOutlinedIcon />,
                    number: "10K+",
                    label: "Devices Collected",
                  },
                  {
                    icon: <RecyclingOutlinedIcon />,
                    number: "90%+",
                    label: "Devices Reused",
                  },
                  {
                    icon: <VerifiedUserOutlinedIcon />,
                    number: "100%",
                    label: "Secure Handling",
                  },
                  {
                    icon: <EnergySavingsLeafOutlinedIcon />,
                    number: "Green",
                    label: "Eco Friendly",
                  },
                ].map((item) => (
                  <Box
                    component={motion.div}
                    whileHover={{
                      scale: 1.04,
                      y: -4,
                    }}
                    key={item.label}
                    sx={{
                      p: {
                        xs: 1.5,
                        sm: 2,
                      },

                      borderRadius: "13px",
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      transition: "0.3s",

                      "&:hover": {
                        background: "rgba(131,255,156,0.10)",
                        borderColor: "rgba(131,255,156,0.35)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        color: "#83ff9c",
                        mb: 1,

                        "& svg": {
                          fontSize: {
                            xs: 22,
                            sm: 25,
                          },
                        },
                      }}
                    >
                      {item.icon}
                    </Box>

                    <Typography
                      sx={{
                        color: "#ffffff",
                        fontSize: {
                          xs: "19px",
                          sm: "22px",
                        },
                        fontWeight: 700,
                      }}
                    >
                      {item.number}
                    </Typography>

                    <Typography
                      sx={{
                        color: "rgba(255,255,255,0.65)",
                        fontSize: {
                          xs: "9px",
                          sm: "10px",
                        },
                        mt: 0.5,
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {/* BOTTOM CONTENT */}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                  mt: 2.5,
                }}
              >
                <EnergySavingsLeafOutlinedIcon
                  sx={{
                    color: "#83ff9c",
                    fontSize: 18,
                  }}
                />

                <Typography
                  sx={{
                    color: "#ffffff",
                    fontSize: {
                      xs: "10px",
                      sm: "11px",
                    },
                    fontWeight: 500,
                  }}
                >
                  Building A Sustainable Future
                </Typography>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>


      {/* ================= OTHER COMPONENTS ================= */}
      <Product />
      <WhatWeBuy />

      <Weaccept />

      <HowItWork />

      <Box id="about">
        <About />
      </Box>

      <Box id="contact">
        <Contact />
      </Box>
    </Box>
  );
};

export default Home;