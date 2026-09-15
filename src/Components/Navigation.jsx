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
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const BLUE = "#0867e8";
const DARK = "#16213b";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const lastScrollY = useRef(0);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "What We Buy", path: "/what-we-buy" },
    { name: "Conditions We Accept", path: "/condition" },
    { name: "How It Works", path: "/how-it-works" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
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
            initial={{ y: -90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -90, opacity: 0 }}
            transition={{ duration: 0.45 }}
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
                backgroundColor: "#fff",
                color: DARK,
                boxShadow: "0 4px 18px rgba(0,0,0,0.04)",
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
                      xs: "62px !important",
                      md: "68px !important",
                    },
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  {/* Desktop Logo */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Box
                      onClick={() => handleNavigate("/")}
                      sx={{
                        display: { xs: "none", md: "flex" },
                        flexDirection: "column",
                        cursor: "pointer",
                        minWidth: "180px",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "38px",
                          fontWeight: 800,
                          letterSpacing: "-2px",
                          lineHeight: 0.85,
                          color: BLUE,
                        }}
                      >
                        Re
                        <Box component="span" sx={{ color: DARK }}>
                          Tech
                        </Box>
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: "9px",
                          fontWeight: 700,
                          color: DARK,
                          mt: 0.7,
                        }}
                      >
                        Devices Get A Second Life
                      </Typography>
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
                        flexDirection: "column",
                        cursor: "pointer",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: { xs: "27px", sm: "32px" },
                          fontWeight: 800,
                          letterSpacing: "-2px",
                          lineHeight: 0.85,
                          color: BLUE,
                        }}
                      >
                        Re
                        <Box component="span" sx={{ color: DARK }}>
                          Tech
                        </Box>
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: { xs: "7px", sm: "8px" },
                          fontWeight: 700,
                          color: DARK,
                          mt: 0.7,
                          whiteSpace: "nowrap",
                        }}
                      >
                        Devices Get A Second Life
                      </Typography>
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
                          backgroundColor: BLUE,
                          color: "#fff",
                          fontSize: { xs: "11px", sm: "12px" },
                          fontWeight: 600,
                          borderRadius: "10px",
                          px: { xs: 1.5, sm: 2 },
                          py: 1,
                          minWidth: "auto",
                          boxShadow: "none",
                          "&:hover": {
                            backgroundColor: "#075bd6",
                          },
                        }}
                      >
                        Contact
                      </Button>

                      <IconButton
                        onClick={() => setOpen(true)}
                        sx={{
                          color: DARK,
                          width: 42,
                          height: 42,
                          borderRadius: "10px",
                          backgroundColor: "#f7faff",
                          "&:hover": {
                            backgroundColor: "#f1f7ff",
                            color: BLUE,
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
                      gap: { md: 1.5, lg: 2.5 },
                      flex: 1,
                      ml: 4,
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
                            fontSize: "12px",
                            fontWeight: isActive ? 600 : 500,
                            color: isActive ? BLUE : "#101d3a",
                            px: 1,
                            py: 0.8,
                            borderRadius: "18px",
                            backgroundColor: isActive
                              ? "#f1f7ff"
                              : "transparent",
                            "&:hover": {
                              backgroundColor: "#f1f7ff",
                              color: BLUE,
                            },
                            "&::after": {
                              content: '""',
                              position: "absolute",
                              bottom: 4,
                              left: "50%",
                              width: isActive ? "55%" : "0%",
                              height: "2px",
                              backgroundColor: BLUE,
                              transform: "translateX(-50%)",
                              transition: "width 0.3s ease",
                            },
                            "&:hover::after": {
                              width: "55%",
                            },
                          }}
                        >
                          {item.name}
                        </Button>
                      );
                    })}
                  </Box>

                  {/* Desktop Contact */}
                  <Button
                    onClick={() => handleNavigate("/contact")}
                    variant="contained"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      display: { xs: "none", md: "flex" },
                      textTransform: "none",
                      backgroundColor: BLUE,
                      color: "#fff",
                      fontSize: "12px",
                      fontWeight: 600,
                      borderRadius: "11px",
                      px: 2.5,
                      py: 1.3,
                      minWidth: "108px",
                      boxShadow: "none",
                      "&:hover": {
                        backgroundColor: "#075bd6",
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
        transitionDuration={400}
        PaperProps={{
          sx: {
            width: { xs: "82%", sm: "320px" },
            backgroundColor: "#fff",
            borderRadius: "18px 0 0 18px",
            boxShadow: "-10px 0 40px rgba(0,0,0,0.15)",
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
            borderBottom: "1px solid #edf1f5",
          }}
        >
          <Typography
            onClick={() => handleNavigate("/")}
            sx={{
              fontSize: "24px",
              fontWeight: 800,
              letterSpacing: "-1.5px",
              color: BLUE,
              cursor: "pointer",
            }}
          >
            Re
            <Box component="span" sx={{ color: DARK }}>
              Tech
            </Box>
          </Typography>

          <IconButton
            onClick={handleCloseDrawer}
            sx={{
              color: DARK,
              borderRadius: "10px",
              "&:hover": {
                backgroundColor: "#f1f7ff",
                color: BLUE,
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
              <ListItem key={item.name} disablePadding sx={{ mb: 0.6 }}>
                <ListItemButton
                  onClick={() => handleNavigate(item.path)}
                  sx={{
                    position: "relative",
                    borderRadius: "12px",
                    py: 1.3,
                    px: 2,
                    backgroundColor: isActive
                      ? "#f1f7ff"
                      : "transparent",
                    "&:hover": {
                      backgroundColor: "#f1f7ff",
                    },
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      left: 0,
                      top: "15%",
                      width: "3px",
                      height: isActive ? "70%" : 0,
                      borderRadius: "0 5px 5px 0",
                      backgroundColor: BLUE,
                    },
                  }}
                >
                  <ListItemText
                    primary={item.name}
                    primaryTypographyProps={{
                      fontSize: "14px",
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? BLUE : DARK,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Drawer>

      <Box sx={{ height: { xs: "62px", sm: "66px", md: "68px" } }} />
    </>
  );
};

export default Navigation;