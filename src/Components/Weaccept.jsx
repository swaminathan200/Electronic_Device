import React from "react";
import { motion } from "framer-motion";
import { Box, Typography, Button } from "@mui/material";
import ConstructionIcon from "@mui/icons-material/Construction";
import MonitorIcon from "@mui/icons-material/Monitor";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import BoltIcon from "@mui/icons-material/Bolt";
import BatteryAlertIcon from "@mui/icons-material/BatteryAlert";
import StorageIcon from "@mui/icons-material/Storage";
import PowerIcon from "@mui/icons-material/Power";
import ExtensionIcon from "@mui/icons-material/Extension";
import CloseIcon from "@mui/icons-material/Close";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import SpaIcon from "@mui/icons-material/Spa";
import RecyclingIcon from "@mui/icons-material/Recycling";
import EcoIcon from "@mui/icons-material/EnergySavingsLeaf";
import PublicIcon from "@mui/icons-material/Public";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import GroupsIcon from "@mui/icons-material/Groups";
import { useNavigate } from "react-router-dom";
const BLUE = "#0867e8";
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
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};
const cardMotion = {
  hidden: { opacity: 0, y: 25, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};
const conditions = [
  {
    title: "Physical Damage",
    description: "Dents, scratches or any external damage.",
    icon: <ConstructionIcon />,
    bg: "#ffd9e2",
    iconColor: "#e11d48",
  },
  {
    title: "Broken Screen",
    description: "Cracked or shattered screens.",
    icon: <MonitorIcon />,
    bg: "#d7ebff",
    iconColor: "#0878ed",
  },
  {
    title: "Water Damaged",
    description: "Devices affected by water or liquid damage.",
    icon: <WaterDropIcon />,
    bg: "#d3f5ff",
    iconColor: "#009fe3",
  },
  {
    title: "Not Powering On",
    description: "Devices that won't turn on or are dead.",
    icon: <BoltIcon />,
    bg: "#fff0c9",
    iconColor: "#f5a900",
  },
  {
    title: "Battery Issues",
    description: "Battery not charging, draining fast or dead.",
    icon: <BatteryAlertIcon />,
    bg: "#d8f5df",
    iconColor: "#20a34a",
  },
  {
    title: "Storage Failure",
    description: "Faulty HDD/SSD or data-related issues.",
    icon: <StorageIcon />,
    bg: "#e9dcff",
    iconColor: "#7437d8",
  },
  {
    title: "Charging Issues",
    description: "Not charging or power-related problems.",
    icon: <PowerIcon />,
    bg: "#ffe0d1",
    iconColor: "#ed5a16",
  },
  {
    title: "Missing Parts",
    description: "Devices with missing or faulty parts.",
    icon: <ExtensionIcon />,
    bg: "#ffd8e6",
    iconColor: "#d71963",
  },
  {
    title: "Completely Not Working",
    description: "Non-functional devices are also accepted.",
    icon: <CloseIcon />,
    bg: "#e4e9ef",
    iconColor: "#10284a",
  },
  {
    title: "Old / Outdated",
    description: "Older models and outdated devices.",
    icon: <AccessTimeIcon />,
    bg: "#d9ebff",
    iconColor: "#0878ed",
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
const Weaccept = () => {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        overflow: "hidden",
        boxSizing: "border-box",
        background:
          "linear-gradient(180deg, #ffffff 0%, #f8fcff 100%)",
        px: {
          xs: 4,
          sm: 6,
          md: 8,
          lg: 10,
        },
        py: {
          xs: 4,
          sm: 5,
          md: 6,
        },
      }}
    >
      {/* =====================================================
          HEADER
      ===================================================== */}
      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          mb: {
            xs: 3,
            sm: 3.5,
            md: 4,
          },
          px: {
            xs: 1,
            sm: 2,
            md: 0,
          },
          boxSizing: "border-box",
        }}
      >
        <Typography
          sx={{
            fontSize: {
              xs: "9px",
              sm: "10px",
              md: "11px",
            },
            fontWeight: 800,
            letterSpacing: {
              xs: "1px",
              md: "1.5px",
            },
            color: BLUE,
            mb: {
              xs: 0.8,
              md: 1,
            },
            textTransform: "uppercase",
          }}
        >
          WE ACCEPT
        </Typography>
        <Typography
          component="h2"
          sx={{
            fontSize: {
              xs: "25px",
              sm: "32px",
              md: "38px",
              lg: "40px",
            },
            lineHeight: 1.1,
            fontWeight: 800,
            letterSpacing: {
              xs: "-0.7px",
              sm: "-1px",
              md: "-1.2px",
            },
            color: "#10284a",
            mb: {
              xs: 0.8,
              md: 1,
            },
          }}
        >
          All Types of Conditions
        </Typography>
        <Typography
          sx={{
            fontSize: {
              xs: "13px",
              sm: "14px",
              md: "15px",
            },
            lineHeight: 1.55,
            color: "#50647c",
            maxWidth: "720px",
            mx: "auto",
          }}
        >
          From minor issues to completely non-working devices,
          we accept a wide range of conditions.
        </Typography>
      </Box>
      {/* =====================================================
          CONDITIONS GRID
      ===================================================== */}
      <Box
        sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
            lg: "repeat(5, minmax(0, 1fr))",
          },
          gap: {
            xs: "10px",
            sm: "12px",
            md: "14px",
            lg: "14px",
          },
          boxSizing: "border-box",
        }}
      >
        {conditions.map((item, index) => (
          <Box
            component={motion.div}
            key={index}
            variants={cardMotion}
            whileHover={{
              y: -6,
              scale: 1.025,
              boxShadow: "0 12px 28px rgba(8, 103, 232, 0.14)",
            }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            sx={{
              width: "100%",
              minWidth: 0,
              minHeight: {
                xs: "112px",
                sm: "120px",
                md: "115px",
                lg: "105px",
              },
              display: "flex",
              alignItems: "center",
              gap: {
                xs: "12px",
                sm: "13px",
                md: "12px",
              },
              px: {
                xs: "13px",
                sm: "14px",
                md: "13px",
              },
              py: {
                xs: "14px",
                sm: "15px",
                md: "13px",
              },
              boxSizing: "border-box",
              backgroundColor: "#f5faff",
              border: "1px solid #e3edf6",
              borderRadius: "9px",
              transition:
                "transform 0.25s ease, box-shadow 0.25s ease",
              "&:hover": {
                transform: {
                  xs: "none",
                  sm: "translateY(-4px)",
                },
                boxShadow:
                  "0 8px 20px rgba(8, 103, 232, 0.10)",
              },
            }}
          >
            {/* ICON */}
            <Box
              component={motion.div}
              whileHover={{ rotate: 8, scale: 1.1 }}
              transition={{ duration: 0.25 }}
              sx={{
                flexShrink: 0,
                width: {
                  xs: 46,
                  sm: 48,
                  md: 48,
                  lg: 50,
                },
                height: {
                  xs: 46,
                  sm: 48,
                  md: 48,
                  lg: 50,
                },
                borderRadius: "50%",
                backgroundColor: item.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: item.iconColor,
                "& svg": {
                  fontSize: {
                    xs: 23,
                    sm: 24,
                    md: 25,
                  },
                },
              }}
            >
              {item.icon}
            </Box>
            {/* TEXT */}
            <Box
              sx={{
                minWidth: 0,
                flex: 1,
              }}
            >
              <Typography
                sx={{
                  fontSize: {
                    xs: "13px",
                    sm: "13px",
                    md: "13px",
                  },
                  fontWeight: 800,
                  color: "#10284a",
                  lineHeight: 1.3,
                  mb: "5px",
                  overflowWrap: "break-word",
                }}
              >
                {item.title}
              </Typography>
              <Typography
                sx={{
                  fontSize: {
                    xs: "13px",
                    sm: "13px",
                    md: "13px",
                  },
                  lineHeight: 1.5,
                  color: "#536982",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {item.description}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
      {/* =====================================================
          BLUE CTA
      ===================================================== */}
      <Box
        component={motion.div}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={stagger}
        sx={{
          width: "100%",
          mt: {
            xs: 4,
            sm: 5,
            md: 6,
          },
        }}
      >
        <Box
          component={motion.div}
          variants={fadeUp}
          whileInView="visible"
          initial="hidden"
          viewport={{ once: true, amount: 0.25 }}
          sx={{
            width: "100%",
            minHeight: {
              xs: "auto",
              sm: "220px",
              md: "112px",
            },
            position: "relative",
            overflow: "hidden",
            borderRadius: {
              xs: "10px",
              md: "9px",
            },
            background:
              "linear-gradient(110deg, #074b87 0%, #0874c9 48%, #087bd9 100%)",
            display: {
              xs: "flex",
              md: "flex",
            },
            flexDirection: {
              xs: "column",
              sm: "column",
              md: "row",
            },
            alignItems: {
              xs: "stretch",
              sm: "center",
              md: "center",
            },
            px: {
              xs: 2,
              sm: 3,
              md: 4,
              lg: 5,
            },
            py: {
              xs: 3,
              sm: 3.5,
              md: 1.8,
            },
            gap: {
              xs: 2.5,
              sm: 2.5,
              md: 0,
            },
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
              width: {
                xs: "400px",
                md: "700px",
              },
              height: {
                xs: "220px",
                md: "300px",
              },
              borderRadius: "50%",
              background:
                "rgba(255,255,255,0.08)",
              left: {
                xs: "20%",
                md: "38%",
              },
              bottom: {
                xs: "-170px",
                md: "-230px",
              },
              transform: "rotate(-12deg)",
              pointerEvents: "none",
            }}
          />
          {/* CTA TOP / LEFT */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              width: {
                xs: "100%",
                md: "auto",
              },
              flex: {
                md: 1,
              },
              minWidth: 0,
              position: "relative",
              zIndex: 2,
            }}
          >
            {/* LEAF */}
            <Box
              component={motion.div}
              initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.2 }}
              whileHover={{ scale: 1.12, rotate: 2 }}
              sx={{
                flexShrink: 0,
                width: {
                  xs: 48,
                  sm: 58,
                  md: 65,
                },
                height: {
                  xs: 60,
                  sm: 70,
                  md: 75,
                },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                mr: {
                  xs: 1.5,
                  sm: 2,
                  md: 2,
                },
              }}
            >
              <SpaIcon
                sx={{
                  fontSize: {
                    xs: 48,
                    sm: 58,
                    md: 64,
                  },
                  transform: "rotate(-8deg)",
                }}
              />
            </Box>
            {/* CTA TEXT */}
            <Box
              sx={{
                minWidth: 0,
                flex: 1,
              }}
            >
              <Typography
                sx={{
                  color: "#ffffff",
                  fontSize: {
                    xs: "9.5px",
                    sm: "9.5px",
                    md: "12px",
                  },
                  fontWeight: 700,
                  letterSpacing: "1px",
                  mb: "4px",
                }}
              >
                LET'S MAKE A DIFFERENCE
              </Typography>
              <Typography
                sx={{
                  color: "#ffffff",
                  fontSize: {
                    xs: "19px",
                    sm: "23px",
                    md: "22px",
                    lg: "23px",
                  },
                  lineHeight: 1.2,
                  fontWeight: 800,
                  whiteSpace: {
                    xs: "normal",
                    md: "nowrap",
                  },
                  mb: "5px",
                }}
              >
                No Matter the Condition, We’ll Take a Look.
              </Typography>
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.95)",
                  fontSize: {
                    xs: "11px",
                    sm: "12px",
                    md: "13px",
                  },
                  lineHeight: 1.4,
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
              justifyContent: {
                xs: "center",
                sm: "center",
                md: "center",
              },
              width: {
                xs: "100%",
                sm: "100%",
                md: "auto",
              },
              mx: {
                xs: 0,
                md: 2,
              },
            }}
          >
            <Button
              component={motion.button}
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate("/contact")}
              sx={{
                minWidth: {
                  xs: "145px",
                  sm: "155px",
                  md: "138px",
                },
                height: {
                  xs: "42px",
                  sm: "44px",
                  md: "38px",
                },
                borderRadius: "8px",
                backgroundColor: "#ffffff",
                color: "#10284a",
                textTransform: "none",
                fontSize: {
                  xs: "11px",
                  sm: "12px",
                  md: "10px",
                },
                fontWeight: 800,
                "&:hover": {
                  backgroundColor: "#f5f9ff",
                  transform: "translateY(-2px)",
                },
                transition: "all 0.25s ease",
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
              backgroundColor:
                "rgba(255,255,255,0.35)",
              flexShrink: 0,
              mx: 2,
              display: {
                xs: "none",
                md: "block",
              },
            }}
          />
          {/* CTA ECO FEATURES */}
          <Box
            sx={{
              position: "relative",
              zIndex: 2,
              display: {
                xs: "grid",
                sm: "grid",
                md: "flex",
              },
              gridTemplateColumns: {
                xs: "repeat(3, 1fr)",
                sm: "repeat(3, 1fr)",
              },
              alignItems: "center",
              justifyContent: "space-between",
              width: {
                xs: "100%",
                sm: "100%",
                md: "250px",
              },
              gap: {
                xs: 1,
                sm: 1.5,
                md: 2,
              },
            }}
          >
            {/* Reduce */}
            <Box
              component={motion.div}
              whileHover={{ y: -5, scale: 1.08 }}
              transition={{ duration: 0.25 }}
              sx={{
                textAlign: "center",
              }}
            >
              <RecyclingIcon
                sx={{
                  color: "#ffffff",
                  fontSize: {
                    xs: 26,
                    sm: 28,
                    md: 29,
                  },
                  mb: "3px",
                }}
              />
              <Typography
                sx={{
                  color: "#ffffff",
                  fontSize: {
                    xs: "8px",
                    sm: "9px",
                    md: "10px",
                  },
                  fontWeight: 700,
                  lineHeight: 1.15,
                }}
              >
                Reduce
                <br />
                E-Waste
              </Typography>
            </Box>
            {/* Reuse */}
            <Box
              component={motion.div}
              whileHover={{ y: -5, scale: 1.08 }}
              transition={{ duration: 0.25 }}
              sx={{
                textAlign: "center",
              }}
            >
              <EcoIcon
                sx={{
                  color: "#ffffff",
                  fontSize: {
                    xs: 27,
                    sm: 29,
                    md: 30,
                  },
                  mb: "3px",
                }}
              />
              <Typography
                sx={{
                  color: "#ffffff",
                  fontSize: {
                    xs: "8px",
                    sm: "9px",
                    md: "10px",
                  },
                  fontWeight: 700,
                  lineHeight: 1.15,
                }}
              >
                Reuse
                <br />
                Devices
              </Typography>
            </Box>
            {/* Cleaner */}
            <Box
              component={motion.div}
              whileHover={{ y: -5, scale: 1.08 }}
              transition={{ duration: 0.25 }}
              sx={{
                textAlign: "center",
              }}
            >
              <PublicIcon
                sx={{
                  color: "#ffffff",
                  fontSize: {
                    xs: 27,
                    sm: 29,
                    md: 30,
                  },
                  mb: "3px",
                }}
              />
              <Typography
                sx={{
                  color: "#ffffff",
                  fontSize: {
                    xs: "8px",
                    sm: "9px",
                    md: "10px",
                  },
                  fontWeight: 700,
                  lineHeight: 1.15,
                }}
              >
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
          mt: {
            xs: 3,
            sm: 4,
            md: 4.5,
          },
          py: {
            xs: 2.5,
            sm: 3,
            md: 3,
          },
          px: {
            xs: 1,
            sm: 2,
            md: 3,
          },
          backgroundColor: "#ffffff",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(3, minmax(0, 1fr))",
          },
          gap: {
            xs: 2.5,
            sm: 2,
            md: 3,
          },
          alignItems: "center",
          borderTop: "1px solid #edf3f8",
          borderBottom: "1px solid #edf3f8",
          boxSizing: "border-box",
        }}
      >
        {trustItems.map((item, index) => (
          <Box
            component={motion.div}
            key={index}
            variants={cardMotion}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ duration: 0.25 }}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: {
                xs: "flex-start",
                sm: "center",
              },
              gap: {
                xs: 1.5,
                sm: 1.3,
                md: 1.5,
              },
              minWidth: 0,
            }}
          >
            {/* TRUST ICON */}
            <Box
              component={motion.div}
              whileHover={{ rotate: 8, scale: 1.1 }}
              transition={{ duration: 0.25 }}
              sx={{
                width: {
                  xs: 43,
                  sm: 42,
                  md: 45,
                },
                height: {
                  xs: 43,
                  sm: 42,
                  md: 45,
                },
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: BLUE,
                "& svg": {
                  fontSize: {
                    xs: 34,
                    sm: 34,
                    md: 38,
                  },
                },
              }}
            >
              {item.icon}
            </Box>
            {/* TRUST TEXT */}
            <Box
              sx={{
                minWidth: 0,
              }}
            >
              <Typography
                sx={{
                  fontSize: {
                    xs: "12px",
                    sm: "11px",
                    md: "13px",
                  },
                  fontWeight: 800,
                  color: "#10284a",
                  lineHeight: 1.25,
                  mb: "4px",
                }}
              >
                {item.title}
              </Typography>
              <Typography
                sx={{
                  fontSize: {
                    xs: "12px",
                    sm: "12px",
                    md: "13px",
                  },
                  color: "#536982",
                  lineHeight: 1.4,
                }}
              >
                {item.description}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
export default Weaccept;