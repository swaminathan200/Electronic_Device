

import React, { useEffect, useRef, useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import RecyclingIcon from "@mui/icons-material/Recycling";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// ==================== ECO-LUXE THEME COLORS ====================
const COLORS = {
  primary: "#20a653",
  emerald: "#168344",
  teal: "#0d9488",
  paleGreen: "#e9fbea",
  surface: "#f5fff6",
  white: "#ffffff",
  text: "#183d26",
  muted: "#55705e",
  border: "rgba(32, 166, 83, 0.2)",
};

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const lastScrollY = useRef(0);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "What We Buy", path: "/what-we-buy" },
    { name: "Conditions We Accept", path: "/we-accept" },
    { name: "How It Works", path: "/how-it-works" },
    { name: "About Us", path: "/about" },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
    setShowNavbar(true);
    lastScrollY.current = 0;
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 10) {
        setShowNavbar(true);
      } else if (currentScrollY > lastScrollY.current) {
        setShowNavbar(false);
        setOpen(false);
      } else if (currentScrollY < lastScrollY.current) {
        setShowNavbar(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (path) => {
    setOpen(false);

    if (location.pathname === path) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
      setShowNavbar(true);
      return;
    }

    navigate(path);
  };

  const handleCloseDrawer = () => {
    setOpen(false);
  };

  return (
    <>
      <AnimatePresence>
        {showNavbar && (
          <motion.div
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              zIndex: 1200,
            }}
          >
            <AppBar
              position="static"
              elevation={0}
              sx={{
                backgroundColor: "rgba(255, 255, 255, 0.92)",
                backdropFilter: "blur(12px)",
                color: COLORS.text,
                borderBottom: `1px solid ${COLORS.border}`,
                boxShadow: "0 6px 24px rgba(24, 61, 38, 0.05)",
              }}
            >
              <Container
                maxWidth={false}
                sx={{ px: { xs: 2, sm: 4, md: 6, lg: 10 } }}
              >
                <Toolbar
                  disableGutters
                  sx={{
                    minHeight: {
                      xs: "64px !important",
                      md: "72px !important",
                    },
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  {/* Desktop Brand Logo */}
                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45 }}
                  >
                    <Box
                      onClick={() => handleNavigate("/")}
                      sx={{
                        display: { xs: "none", md: "flex" },
                        alignItems: "center",
                        gap: 1.2,
                        cursor: "pointer",
                        minWidth: "185px",
                      }}
                    >
                      <Box
                        sx={{
                          width: 38,
                          height: 38,
                          borderRadius: "11px",
                          background: `linear-gradient(135deg, ${COLORS.emerald} 0%, ${COLORS.primary} 100%)`,
                          color: COLORS.white,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 6px 14px rgba(32, 166, 83, 0.22)",
                        }}
                      >
                        <RecyclingIcon sx={{ fontSize: 21 }} />
                      </Box>

                      <Box sx={{ display: "flex", flexDirection: "column" }}>
                        <Typography
                          sx={{

                            fontSize: "38px",
                          fontWeight: 800,
                          letterSpacing: "-2px",
                          lineHeight: 0.85,
            
                            color: COLORS.text,
                          }}
                        >
                          Bismi
                          <Box component="span" sx={{ color: COLORS.primary }}>
                            Scrap
                          </Box>
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: "10px",
                            fontWeight: 500,
                            letterSpacing: "0.4px",
                            color: COLORS.muted,
                            mt: 0.35,
                          }}
                        >
                          Devices Get A Second Life
                        </Typography>
                      </Box>
                    </Box>
                  </motion.div>

                  {/* Mobile Navbar */}
                  <Box
                    sx={{
                      display: { xs: "flex", md: "none" },
                      width: "100%",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box
                      onClick={() => handleNavigate("/")}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        cursor: "pointer",
                      }}
                    >
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: "9px",
                          background: `linear-gradient(135deg, ${COLORS.emerald} 0%, ${COLORS.primary} 100%)`,
                          color: COLORS.white,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <RecyclingIcon sx={{ fontSize: 18 }} />
                      </Box>

                      <Box sx={{ display: "flex", flexDirection: "column" }}>
                        <Typography
                          sx={{
                            fontSize: { xs: "21px", sm: "24px" },
                            fontWeight: 700,
                            letterSpacing: "-0.6px",
                            lineHeight: 1,
                            color: COLORS.text,
                          }}
                        >
                          Bismi
                          <Box component="span" sx={{ color: COLORS.primary }}>
                            Scrap
                          </Box>
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: "9px",
                            fontWeight: 500,
                            color: COLORS.muted,
                            mt: 0.3,
                            whiteSpace: "nowrap",
                          }}
                        >
                          Devices Get A Second Life
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <Button
                        onClick={() => handleNavigate("/contact")}
                        variant="contained"
                        sx={{
                          textTransform: "none",
                          background: `linear-gradient(120deg, ${COLORS.emerald} 0%, ${COLORS.primary} 100%)`,
                          color: COLORS.white,
                          fontSize: "12px",
                          fontWeight: 600,
                          borderRadius: "10px",
                          px: 1.6,
                          py: 0.85,
                          minWidth: "auto",
                          boxShadow: "0 6px 14px rgba(32, 166, 83, 0.2)",
                          "&:hover": {
                            background: `linear-gradient(120deg, ${COLORS.primary} 0%, ${COLORS.teal} 100%)`,
                          },
                        }}
                      >
                        Contact
                      </Button>

                      <IconButton
                        onClick={() => setOpen(true)}
                        aria-label="Open menu"
                        sx={{
                          color: COLORS.text,
                          width: 40,
                          height: 40,
                          borderRadius: "10px",
                          backgroundColor: COLORS.surface,
                          border: `1px solid ${COLORS.border}`,
                          "&:hover": {
                            backgroundColor: COLORS.paleGreen,
                            color: COLORS.primary,
                          },
                        }}
                      >
                        <MenuIcon />
                      </IconButton>
                    </Box>
                  </Box>

                  {/* Desktop Menu */}
                  <Box
                    sx={{
                      display: { xs: "none", md: "flex" },
                      alignItems: "center",
                      justifyContent: "center",
                      gap: { md: 1, lg: 1.8 },
                      flex: 1,
                      ml: 3,
                    }}
                  >
                    {menuItems.map((item) => {
                      const isActive = location.pathname === item.path;

                      return (
                        <Button
                          key={item.name}
                          onClick={() => handleNavigate(item.path)}
                          sx={{
                            position: "relative",
                            textTransform: "none",
                            fontSize: "13.5px",
                            fontWeight: isActive ? 600 : 500,
                            color: isActive ? COLORS.emerald : COLORS.text,
                            px: 1.8,
                            py: 0.9,
                            borderRadius: "12px",
                            backgroundColor: "transparent",
                            transition: "color 0.2s ease",
                            "&:hover": {
                              backgroundColor: COLORS.surface,
                              color: COLORS.primary,
                            },
                          }}
                        >
                          {isActive && (
                            <Box
                              component={motion.span}
                              layoutId="activeNavPill"
                              transition={{
                                type: "spring",
                                stiffness: 360,
                                damping: 28,
                              }}
                              sx={{
                                position: "absolute",
                                inset: 0,
                                borderRadius: "12px",
                                backgroundColor: COLORS.paleGreen,
                                border: `1px solid ${COLORS.border}`,
                                zIndex: 0,
                              }}
                            />
                          )}
                          <Box component="span" sx={{ position: "relative", zIndex: 1 }}>
                            {item.name}
                          </Box>
                        </Button>
                      );
                    })}
                  </Box>

                  {/* Desktop Contact CTA */}
                  <Button
                    component={motion.button}
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleNavigate("/contact")}
                    variant="contained"
                    endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                    sx={{
                      display: { xs: "none", md: "flex" },
                      textTransform: "none",
                      background: `linear-gradient(120deg, ${COLORS.emerald} 0%, ${COLORS.primary} 100%)`,
                      color: COLORS.white,
                      fontSize: "13.5px",
                      fontWeight: 600,
                      borderRadius: "12px",
                      px: 2.5,
                      py: 1.15,
                      minWidth: "122px",
                      boxShadow: "0 8px 18px rgba(32, 166, 83, 0.22)",
                      "&:hover": {
                        background: `linear-gradient(120deg, ${COLORS.primary} 0%, ${COLORS.teal} 100%)`,
                        boxShadow: "0 12px 22px rgba(32, 166, 83, 0.28)",
                      },
                    }}
                  >
                    Contact
                  </Button>
                </Toolbar>
              </Container>
            </AppBar>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={handleCloseDrawer}
        transitionDuration={350}
        PaperProps={{
          sx: {
            width: { xs: "82%", sm: "320px" },
            backgroundColor: COLORS.white,
            borderLeft: `1px solid ${COLORS.border}`,
            borderRadius: "20px 0 0 20px",
            boxShadow: "-12px 0 36px rgba(24, 61, 38, 0.12)",
          },
        }}
      >
        <Box
          sx={{
            height: "68px",
            px: 2.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: COLORS.surface,
            borderBottom: `1px solid ${COLORS.border}`,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <RecyclingIcon sx={{ color: COLORS.primary, fontSize: 22 }} />
            <Typography
              onClick={() => handleNavigate("/")}
              sx={{
                fontSize: "21px",
                fontWeight: 700,
                letterSpacing: "-0.5px",
                color: COLORS.text,
                cursor: "pointer",
              }}
            >
              Bismi
              <Box component="span" sx={{ color: COLORS.primary }}>
                Scrap
              </Box>
            </Typography>
          </Box>

          <IconButton
            onClick={handleCloseDrawer}
            aria-label="Close menu"
            sx={{
              color: COLORS.text,
              borderRadius: "10px",
              backgroundColor: COLORS.white,
              border: `1px solid ${COLORS.border}`,
              "&:hover": {
                backgroundColor: COLORS.paleGreen,
                color: COLORS.primary,
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <List sx={{ px: 2, py: 2 }}>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <ListItem key={item.name} disablePadding sx={{ mb: 0.7 }}>
                <ListItemButton
                  onClick={() => handleNavigate(item.path)}
                  sx={{
                    borderRadius: "12px",
                    py: 1.25,
                    px: 2,
                    backgroundColor: isActive ? COLORS.paleGreen : "transparent",
                    border: isActive
                      ? `1px solid ${COLORS.border}`
                      : "1px solid transparent",
                    "&:hover": {
                      backgroundColor: COLORS.surface,
                    },
                  }}
                >
                  <ListItemText
                    primary={item.name}
                    primaryTypographyProps={{
                      fontSize: "14.5px",
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? COLORS.emerald : COLORS.text,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Divider sx={{ borderColor: COLORS.border, mx: 2, my: 1 }} />

        <Box sx={{ px: 2, pt: 1.5 }}>
          <Button
            fullWidth
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            onClick={() => handleNavigate("/contact")}
            sx={{
              textTransform: "none",
              background: `linear-gradient(120deg, ${COLORS.emerald} 0%, ${COLORS.primary} 100%)`,
              color: COLORS.white,
              fontSize: "14px",
              fontWeight: 600,
              borderRadius: "12px",
              py: 1.3,
              boxShadow: "0 8px 18px rgba(32, 166, 83, 0.22)",
            }}
          >
            Schedule Pickup
          </Button>
        </Box>
      </Drawer>

      <Box sx={{ height: { xs: "64px", md: "72px" } }} />
    </>
  );
};

export default Navigation;