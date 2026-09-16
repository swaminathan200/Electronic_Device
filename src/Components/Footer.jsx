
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
  Bolt,
} from "@mui/icons-material";

// ============================================================
// THEME
// ============================================================

const theme = createTheme({
  palette: {
    primary: {
      main: "#004fe6",
      light: "#3b82f6",
      dark: "#0038a8",
    },
    background: {
      default: "#090d16",
      paper: "#111827",
    },
    text: {
      primary: "#ffffff",
      secondary: "#9ca3af",
    },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

// ============================================================
// FOOTER
// ============================================================

const Footer = () => {
  // ==========================================================
  // DATA
  // ==========================================================

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "What We Buy", path: "/what-we-buy" },
    { name: "Condition We Accept", path: "/condition" },
    { name: "How It Works", path: "/how-it-works" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const services = [
    "Sell Old Smartphones",
    "Buy Certified Laptops",
    "Instant Cash Valuation",
    "Free Doorstep Pickup",
    "32-Point Quality Check",
    "Warranty Claims",
  ];

  const socialIcons = [
    <Facebook />,
    <Instagram />,
    <Twitter />,
    <LinkedIn />,
    <YouTube />,
  ];

  // ==========================================================
  // RETURN
  // ==========================================================

  return (
    <ThemeProvider theme={theme}>
      <Box
        component="footer"
        sx={{
          width: "100%",
          bgcolor: "background.default",
          color: "text.primary",
          pt: {
            xs: 5,
            sm: 6,
            md: 8,
          },
          pb: {
            xs: 3,
            sm: 3.5,
            md: 4,
          },
          borderTop: "1px solid rgba(255,255,255,0.08)",
          position: "relative",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        <Container
          maxWidth="xl"
          sx={{
            px: {
              xs: 2,
              sm: 3,
              md: 4,
              lg: 5,
            },
          }}
        >
          {/* ==================================================
              MAIN FOOTER
          ================================================== */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                  md: "2fr 1fr 1.3fr 1.3fr",
                },
                gap: {
                  xs: 5,
                  sm: 5,
                  md: 4,
                  lg: 6,
                },
                mb: {
                  xs: 5,
                  sm: 6,
                  md: 7,
                },
              }}
            >
              {/* ==================================================
                  BRAND
              ================================================== */}

              <Box
                sx={{
                  textAlign: {
                    xs: "center",
                    sm: "left",
                    md: "left",
                  },
                }}
              >
                {/* LOGO */}

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    mb: 2.5,
                    justifyContent: {
                      xs: "center",
                      sm: "flex-start",
                      md: "flex-start",
                    },
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: "primary.main",
                      width: {
                        xs: 42,
                        sm: 45,
                        md: 48,
                      },
                      height: {
                        xs: 42,
                        sm: 45,
                        md: 48,
                      },
                      fontWeight: 900,
                      boxShadow: "0 8px 20px rgba(0,79,230,0.4)",
                    }}
                  >
                    <Bolt
                      sx={{
                        fontSize: {
                          xs: 24,
                          md: 29,
                        },
                      }}
                    />
                  </Avatar>

                  <Typography
                    sx={{
                      fontSize: {
                        xs: "24px",
                        sm: "27px",
                        md: "30px",
                      },
                      fontWeight: 900,
                      color: "#ffffff",
                      letterSpacing: "-0.5px",
                    }}
                  >
                    Bismi
                    <Box component="span" sx={{ color: "primary.main" }}>
                      scrap
                    </Box>
                  </Typography>
                </Box>

                {/* DESCRIPTION */}

                <Typography
                  sx={{
                    color: "text.secondary",
                    fontSize: {
                      xs: "13px",
                      sm: "13px",
                      md: "13px",
                    },
                    fontWeight: 500,
                    lineHeight: 1.8,
                    maxWidth: "520px",
                    mb: 3,
                    textAlign: {
                      xs: "center",
                      sm: "left",
                      md: "left",
                    },
                  }}
                >
                  Your ultimate digital destination for buying certified
                  refurbished gadgets and selling your old electronic devices
                  for instant cash with 100% transparency.
                </Typography>

                {/* SOCIAL ICONS */}

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                    justifyContent: {
                      xs: "center",
                      sm: "flex-start",
                      md: "flex-start",
                    },
                  }}
                >
                  {socialIcons.map((icon, index) => (
                    <motion.div
                      key={`social-${index}`}
                      whileHover={{ y: -4, scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <IconButton
                        sx={{
                          width: {
                            xs: 36,
                            sm: 38,
                            md: 40,
                          },
                          height: {
                            xs: 36,
                            sm: 38,
                            md: 40,
                          },
                          bgcolor: "rgba(255,255,255,0.05)",
                          color: "#ffffff",
                          "&:hover": {
                            bgcolor: "#004fe6",
                            transform: "translateY(-3px)",
                          },
                          transition: "all 0.3s ease",
                        }}
                      >
                        {icon}
                      </IconButton>
                    </motion.div>
                  ))}
                </Box>
              </Box>

              {/* ==================================================
                  QUICK LINKS
              ================================================== */}

              <Box
                sx={{
                  textAlign: {
                    xs: "center",
                    sm: "left",
                    md: "left",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: {
                      xs: "15px",
                      sm: "16px",
                      md: "18px",
                    },
                    fontWeight: 800,
                    color: "#ffffff",
                    mb: 2.5,
                  }}
                >
                  Quick Links
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: {
                      xs: 1.2,
                      md: 1.5,
                    },
                    alignItems: {
                      xs: "center",
                      sm: "flex-start",
                      md: "flex-start",
                    },
                  }}
                >
                  {quickLinks.map((item, index) => (
                    <Link
                      key={index}
                      component={RouterLink}
                      to={item.path}
                      underline="none"
                      sx={{
                        color: "text.secondary",
                        fontSize: {
                          xs: "11px",
                          sm: "12px",
                          md: "13px",
                        },
                        fontWeight: 600,
                        width: "fit-content",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          color: "#3b82f6",
                          pl: 0.8,
                        },
                      }}
                    >
                      {item.name}
                    </Link>
                  ))}
                </Box>
              </Box>

              {/* ==================================================
                  SERVICES
              ================================================== */}

              <Box
                sx={{
                  textAlign: {
                    xs: "center",
                    sm: "left",
                    md: "left",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: {
                      xs: "15px",
                      sm: "16px",
                      md: "18px",
                    },
                    fontWeight: 800,
                    color: "#ffffff",
                    mb: 2.5,
                  }}
                >
                  Our Services
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: {
                      xs: 1.2,
                      md: 1.5,
                    },
                    alignItems: {
                      xs: "center",
                      sm: "flex-start",
                      md: "flex-start",
                    },
                  }}
                >
                  {services.map((item, index) => (
                    <Link
                      key={index}
                      href="#"
                      underline="none"
                      sx={{
                        color: "text.secondary",
                        fontSize: {
                          xs: "11px",
                          sm: "12px",
                          md: "13px",
                        },
                        fontWeight: 600,
                        width: "fit-content",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          color: "#3b82f6",
                          pl: 0.8,
                        },
                      }}
                    >
                      {item}
                    </Link>
                  ))}
                </Box>
              </Box>

              {/* ==================================================
                  HEAD OFFICE
              ================================================== */}

              <Box
                sx={{
                  textAlign: {
                    xs: "center",
                    sm: "left",
                    md: "left",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: {
                      xs: "15px",
                      sm: "16px",
                      md: "18px",
                    },
                    fontWeight: 800,
                    color: "#ffffff",
                    mb: 2.5,
                  }}
                >
                  Head Office
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: {
                      xs: 1.8,
                      md: 2.2,
                    },
                  }}
                >
                  {/* ADDRESS */}

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1.3,
                      justifyContent: {
                        xs: "center",
                        sm: "flex-start",
                        md: "flex-start",
                      },
                    }}
                  >
                    <LocationOn
                      sx={{
                        color: "#3b82f6",
                        fontSize: 22,
                        flexShrink: 0,
                        mt: 0.2,
                      }}
                    />

                    <Typography
                      sx={{
                        color: "text.secondary",
                        fontSize: {
                          xs: "10px",
                          sm: "11px",
                          md: "12px",
                        },
                        fontWeight: 600,
                        lineHeight: 1.6,
                        textAlign: {
                          xs: "left",
                          sm: "left",
                          md: "left",
                        },
                      }}
                    >
                      No.5 JK Garden Keenikarai,Mayiladuthurai, Tamil Nadu 609001
                    </Typography>
                  </Box>

                  {/* PHONE */}

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.3,
                      justifyContent: {
                        xs: "center",
                        sm: "flex-start",
                        md: "flex-start",
                      },
                    }}
                  >
                    <Phone
                      sx={{
                        color: "#3b82f6",
                        fontSize: 21,
                        flexShrink: 0,
                      }}
                    />

                    <Typography
                      sx={{
                        color: "text.secondary",
                        fontSize: {
                          xs: "12px",
                          sm: "12px",
                          md: "13px",
                        },
                        fontWeight: 600,
                      }}
                    >
                      +918122122624
                    </Typography>
                  </Box>

                  {/* EMAIL */}

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.3,
                      justifyContent: {
                        xs: "center",
                        sm: "flex-start",
                        md: "flex-start",
                      },
                      minWidth: 0,
                    }}
                  >
                    <Email
                      sx={{
                        color: "#3b82f6",
                        fontSize: 21,
                        flexShrink: 0,
                      }}
                    />

                    <Typography
                      sx={{
                        color: "text.secondary",
                        fontSize: {
                          xs: "12px",
                          sm: "12px",
                          md: "13px",
                        },
                        fontWeight: 600,
                        overflowWrap: "anywhere",
                      }}
                    >
                      Bismiscrapmyd@gmail.com
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </motion.div>

          {/* ==================================================
              DIVIDER
          ================================================== */}

          <Divider
            sx={{
              borderColor: "rgba(255,255,255,0.08)",
              mb: 3,
            }}
          />

          {/* ==================================================
              BOTTOM FOOTER
          ================================================== */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: {
                  xs: "column",
                  sm: "row",
                },
                justifyContent: {
                  xs: "center",
                  sm: "space-between",
                },
                alignItems: "center",
                gap: 2.5,
                textAlign: {
                  xs: "center",
                  sm: "left",
                },
              }}
            >
              {/* COPYRIGHT */}

              <Typography
                sx={{
                  color: "text.secondary",
                  fontSize: {
                    xs: "9px",
                    sm: "10px",
                    md: "12px",
                  },
                  fontWeight: 600,
                  lineHeight: 1.5,
                }}
              >
                © {new Date().getFullYear()} ReTech Electronics Pvt Ltd. All
                rights reserved.
              </Typography>

              {/* LEGAL LINKS */}

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: {
                    xs: 1.5,
                    sm: 2.5,
                    md: 4,
                  },
                }}
              >
                {["Privacy Policy", "Terms of Service", "Refund Policy"].map(
                  (item, index) => (
                    <Link
                      key={index}
                      href="#"
                      underline="none"
                      sx={{
                        color: "text.secondary",
                        fontSize: {
                          xs: "9px",
                          sm: "10px",
                          md: "12px",
                        },
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                        "&:hover": {
                          color: "#3b82f6",
                        },
                      }}
                    >
                      {item}
                    </Link>
                  )
                )}
              </Box>
            </Box>
          </motion.div>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default Footer;
