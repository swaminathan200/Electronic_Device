import React from "react";
import { Box, CardContent, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";

// ==================== COLORS ====================

const COLORS = {
  primary: "#20a653",
  green: "#168344",
  lightGreen: "#83ff9c",
  paleGreen: "#e9fbea",
  background: "#f5fff6",
  white: "#ffffff",
  text: "#245b39",
  muted: "#64816b",
  border: "#d8eedc",
};

// ==================== PRODUCT VECTOR ILLUSTRATIONS ====================

const CategoryIllustration = ({ type }) => {
  switch (type) {
    case "laptop":
      return (
        <Box sx={{ width: 72, height: 50 }}>
          <Box sx={{ width: 56, height: 34, mx: "auto", borderRadius: "5px 5px 0 0", backgroundColor: COLORS.text, border: `1.5px solid ${COLORS.primary}`, p: "3px" }}>
            <Box sx={{ width: "100%", height: "100%", borderRadius: "2px", background: `linear-gradient(135deg, ${COLORS.paleGreen}, ${COLORS.lightGreen})` }} />
          </Box>
          <Box sx={{ width: 68, height: 6, mx: "auto", borderRadius: "0 0 5px 5px", backgroundColor: COLORS.primary }} />
        </Box>
      );
    case "desktop":
      return (
        <Box sx={{ width: 72, height: 50, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "5px" }}>
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Box sx={{ width: 42, height: 30, borderRadius: "4px", backgroundColor: COLORS.text, border: `1.5px solid ${COLORS.primary}`, p: "3px" }}>
              <Box sx={{ width: "100%", height: "100%", backgroundColor: COLORS.paleGreen }} />
            </Box>
            <Box sx={{ width: 6, height: 5, backgroundColor: COLORS.primary }} />
            <Box sx={{ width: 18, height: 3, borderRadius: "2px", backgroundColor: COLORS.green }} />
          </Box>
          <Box sx={{ width: 16, height: 38, borderRadius: "3px", backgroundColor: COLORS.paleGreen, border: `1.5px solid ${COLORS.primary}`, p: "3px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Box sx={{ width: "100%", height: 3, backgroundColor: COLORS.primary }} />
            <Box sx={{ width: 5, height: 5, borderRadius: "50%", backgroundColor: COLORS.green, alignSelf: "center" }} />
          </Box>
        </Box>
      );
    case "monitor":
      return (
        <Box sx={{ width: 72, height: 50, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <Box sx={{ width: 58, height: 35, borderRadius: "5px", backgroundColor: COLORS.text, border: `1.5px solid ${COLORS.primary}`, p: "3px" }}>
            <Box sx={{ width: "100%", height: "100%", background: `linear-gradient(120deg, ${COLORS.paleGreen} 40%, ${COLORS.lightGreen} 100%)`, borderRadius: "2px" }} />
          </Box>
          <Box sx={{ width: 8, height: 6, backgroundColor: COLORS.primary }} />
          <Box sx={{ width: 24, height: 3, borderRadius: "3px", backgroundColor: COLORS.green }} />
        </Box>
      );
    case "mobile":
      return (
        <Box sx={{ width: 72, height: 50, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "6px" }}>
          <Box sx={{ width: 28, height: 40, borderRadius: "4px", backgroundColor: COLORS.text, border: `1.5px solid ${COLORS.primary}`, p: "2.5px" }}>
            <Box sx={{ width: "100%", height: "100%", backgroundColor: COLORS.paleGreen, borderRadius: "2px" }} />
          </Box>
          <Box sx={{ width: 18, height: 32, borderRadius: "4px", backgroundColor: COLORS.text, border: `1.5px solid ${COLORS.primary}`, p: "2px" }}>
            <Box sx={{ width: "100%", height: "100%", backgroundColor: COLORS.lightGreen, borderRadius: "1.5px" }} />
          </Box>
        </Box>
      );
    case "tv":
      return (
        <Box sx={{ width: 72, height: 50, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <Box sx={{ width: 62, height: 36, borderRadius: "4px", backgroundColor: COLORS.text, border: `1.5px solid ${COLORS.primary}`, p: "3px" }}>
            <Box sx={{ width: "100%", height: "100%", background: `linear-gradient(135deg, ${COLORS.paleGreen}, ${COLORS.white})`, borderRadius: "2px" }} />
          </Box>
          <Box sx={{ width: 44, display: "flex", justifyContent: "space-between", mt: "2px" }}>
            <Box sx={{ width: 8, height: 3, backgroundColor: COLORS.green, transform: "rotate(-20deg)" }} />
            <Box sx={{ width: 8, height: 3, backgroundColor: COLORS.green, transform: "rotate(20deg)" }} />
          </Box>
        </Box>
      );
    case "printer":
      return (
        <Box sx={{ width: 72, height: 50, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <Box sx={{ width: 30, height: 9, backgroundColor: COLORS.white, border: `1.5px solid ${COLORS.primary}`, borderBottom: "none", borderRadius: "2px 2px 0 0" }} />
          <Box sx={{ width: 54, height: 22, borderRadius: "5px", backgroundColor: COLORS.primary, display: "flex", alignItems: "center", justifyContent: "flex-end", px: 1 }}>
            <Box sx={{ width: 5, height: 5, borderRadius: "50%", backgroundColor: COLORS.lightGreen }} />
          </Box>
          <Box sx={{ width: 34, height: 8, backgroundColor: COLORS.paleGreen, border: `1.5px solid ${COLORS.green}`, borderTop: "none" }} />
        </Box>
      );
    case "storage":
      return (
        <Box sx={{ width: 72, height: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Box sx={{ width: 38, height: 44, borderRadius: "5px", backgroundColor: COLORS.paleGreen, border: `1.5px solid ${COLORS.primary}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", py: 0.7 }}>
            <Box sx={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${COLORS.green}`, backgroundColor: COLORS.white }} />
            <Box sx={{ width: 22, height: 3, backgroundColor: COLORS.primary }} />
          </Box>
        </Box>
      );
    case "parts":
      return (
        <Box sx={{ width: 72, height: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Box sx={{ width: 46, height: 38, borderRadius: "5px", backgroundColor: COLORS.green, border: `1.5px solid ${COLORS.text}`, p: "5px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px" }}>
            <Box sx={{ backgroundColor: COLORS.lightGreen, borderRadius: "2px" }} />
            <Box sx={{ backgroundColor: COLORS.paleGreen, borderRadius: "2px" }} />
            <Box sx={{ gridColumn: "span 2", backgroundColor: COLORS.white, borderRadius: "2px" }} />
          </Box>
        </Box>
      );
    case "battery":
      return (
        <Box sx={{ width: 72, height: 50, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <Box sx={{ display: "flex", gap: 2, mb: "-1px" }}>
            <Box sx={{ width: 7, height: 4, backgroundColor: COLORS.green }} />
            <Box sx={{ width: 7, height: 4, backgroundColor: COLORS.primary }} />
          </Box>
          <Box sx={{ width: 48, height: 32, borderRadius: "5px", backgroundColor: COLORS.paleGreen, border: `1.5px solid ${COLORS.primary}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 0.6 }}>
            <Box sx={{ width: 11, height: 16, borderRadius: "2px", backgroundColor: COLORS.primary }} />
            <Box sx={{ width: 11, height: 16, borderRadius: "2px", backgroundColor: COLORS.lightGreen }} />
          </Box>
        </Box>
      );
    case "appliance":
      return (
        <Box sx={{ width: 72, height: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Box sx={{ width: 36, height: 42, borderRadius: "5px", backgroundColor: COLORS.white, border: `1.5px solid ${COLORS.primary}`, p: "4px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between" }}>
            <Box sx={{ width: "100%", height: 5, backgroundColor: COLORS.paleGreen, border: `1px solid ${COLORS.border}` }} />
            <Box sx={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${COLORS.primary}`, backgroundColor: COLORS.paleGreen }} />
          </Box>
        </Box>
      );
    case "cables":
      return (
        <Box sx={{ width: 72, height: 50, display: "flex", alignItems: "center", justifyContent: "center", gap: 1 }}>
          {[1, 2].map((plug) => (
            <Box key={plug} sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Box sx={{ width: 14, height: 14, borderRadius: "3px", backgroundColor: plug === 1 ? COLORS.primary : COLORS.green }} />
              <Box sx={{ width: 3, height: 16, backgroundColor: COLORS.text }} />
            </Box>
          ))}
        </Box>
      );
    default:
      return (
        <Box sx={{ width: 72, height: 50, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <Box sx={{ display: "flex", gap: 2.5, mb: "-2px" }}>
            <Box sx={{ width: 2.5, height: 13, backgroundColor: COLORS.green, transform: "rotate(-12deg)" }} />
            <Box sx={{ width: 2.5, height: 13, backgroundColor: COLORS.green, transform: "rotate(12deg)" }} />
          </Box>
          <Box sx={{ width: 48, height: 18, borderRadius: "5px", backgroundColor: COLORS.paleGreen, border: `1.5px solid ${COLORS.primary}` }} />
        </Box>
      );
  }
};

// ==================== DATA ====================

const categories = [
  { type: "laptop", tag: "PORTABLE", title: "Laptops", description: "Broken screens, not powering on, water damage, etc." },
  { type: "desktop", tag: "SYSTEMS", title: "Desktop Computers", description: "Old or faulty desktops, missing parts, not working, etc." },
  { type: "monitor", tag: "DISPLAYS", title: "Monitors", description: "LCD, LED, curved monitors, screen issues, dead pixels, etc." },
  { type: "mobile", tag: "HANDHELD", title: "Mobiles & Tablets", description: "Cracked screen, water damage, not working, etc." },
  { type: "tv", tag: "TELEVISION", title: "LED & Smart TVs", description: "Damaged TV screens, backlight issues, dead power boards." },
  { type: "printer", tag: "OFFICE", title: "Printers & Scanners", description: "Inkjet, laser printers, not working, paper jam, etc." },
  { type: "storage", tag: "STORAGE", title: "HDD / SSD", description: "Internal or external drives, working or not working." },
  { type: "parts", tag: "HARDWARE", title: "Computer Parts", description: "Motherboards, RAM, GPU, CPU, SMPS, cooling fans, etc." },
  { type: "battery", tag: "POWER", title: "UPS & Batteries", description: "Old UPS units, inverter batteries, laptop battery packs." },
  { type: "appliance", tag: "APPLIANCES", title: "Home Electronics", description: "Microwave ovens, induction stoves, home audio systems." },
  { type: "cables", tag: "ACCESSORIES", title: "Cables & Adapters", description: "Power cords, laptop chargers, HDMI cables, extension boxes." },
  { type: "other", tag: "NETWORKING", title: "Routers & Other Tech", description: "Wi-Fi routers, projectors, switches, set-top boxes, and more." },
];

const benefits = [
  { badge: "TRANSPARENT", title: "Verified Process", text: "Simple and transparent selling process from start to finish." },
  { badge: "DATA PRIVACY", title: "Safe & Secure", text: "Your device and personal information are handled securely." },
  { badge: "TOP RATES", title: "Best Value", text: "Get a fair and competitive price for your electronic device." },
  { badge: "INSTANT", title: "Quick Payment", text: "Fast evaluation and quick payment after confirmation." },
];

// ==================== SLOW FULL-SCREEN LEFT-TO-RIGHT TRUCK PICKUP WITH WIND ====================

const ScreenWideTruckPickup = () => {
  const devices = [
    {
      label: "Laptop",
      startBottom: "40px",
      times: [0, 0.28, 0.34, 0.37, 0.96, 1],
    },
    {
      label: "TV",
      startBottom: "66px",
      times: [0, 0.34, 0.4, 0.43, 0.96, 1],
    },
    {
      label: "CPU",
      startBottom: "92px",
      times: [0, 0.4, 0.46, 0.49, 0.96, 1],
    },
  ];

  const windStreaks = [
    { top: "24px", width: "110px", duration: 6.5, delay: 0 },
    { top: "58px", width: "85px", duration: 5.2, delay: 1.8 },
    { top: "92px", width: "130px", duration: 7.4, delay: 3.1 },
    { top: "42px", width: "70px", duration: 4.8, delay: 4.2 },
  ];

  const windLeaves = [
    { top: "38px", duration: 8, delay: 0.5 },
    { top: "78px", duration: 9.5, delay: 3.2 },
    { top: "115px", duration: 7.2, delay: 5.5 },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        height: { xs: "315px", sm: "345px" },
        position: "relative",
        overflow: "hidden",
        mt: { xs: 2, sm: 3 },
      }}
    >
      {/* Flowing Wind Breeze Lines */}
      {windStreaks.map((wind, i) => (
        <Box
          key={i}
          component={motion.div}
          animate={{
            x: ["-15vw", "110vw"],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: wind.duration,
            repeat: Infinity,
            delay: wind.delay,
            ease: "linear",
          }}
          sx={{
            position: "absolute",
            top: wind.top,
            left: 0,
            width: wind.width,
            height: "2.5px",
            borderRadius: "4px",
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.95), rgba(32,166,83,0.28), transparent)",
            zIndex: 1,
          }}
        />
      ))}

      {/* Drifting Leaves in the Wind */}
      {windLeaves.map((leaf, i) => (
        <Box
          key={i}
          component={motion.div}
          animate={{
            x: ["-5vw", "105vw"],
            y: [0, -14, 10, -8, 12],
            rotate: [0, 140, 290, 420],
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            delay: leaf.delay,
            ease: "easeInOut",
          }}
          sx={{
            position: "absolute",
            top: leaf.top,
            left: 0,
            width: "10px",
            height: "6px",
            borderRadius: "10px 0 10px 0",
            backgroundColor: COLORS.primary,
            zIndex: 2,
          }}
        />
      ))}

      {/* Drifting Clouds */}
      <Box
        component={motion.div}
        animate={{ x: ["-15vw", "110vw"] }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        sx={{
          position: "absolute",
          top: "14px",
          left: 0,
          width: "96px",
          height: "20px",
          borderRadius: "20px",
          backgroundColor: "rgba(255, 255, 255, 0.92)",
        }}
      />

      {/* Swaying Tree Left of House (Wind Effect) */}
      <Box
        sx={{
          position: "absolute",
          left: { xs: "2px", sm: "3%", md: "5.5%" },
          bottom: "36px",
          display: { xs: "none", sm: "flex" },
          flexDirection: "column",
          alignItems: "center",
          zIndex: 1,
        }}
      >
        <Box
          component={motion.div}
          animate={{ rotate: [-3.5, 4.5, -3.5] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          sx={{
            transformOrigin: "bottom center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: "-4px",
          }}
        >
          <Box sx={{ width: "50px", height: "50px", borderRadius: "50%", backgroundColor: COLORS.primary, mb: "-18px" }} />
          <Box sx={{ width: "70px", height: "62px", borderRadius: "50%", backgroundColor: COLORS.green }} />
        </Box>
        <Box sx={{ width: "12px", height: "54px", backgroundColor: COLORS.text, borderRadius: "2px" }} />
      </Box>

      {/* Tall & Grand Detailed House */}
      <Box
        sx={{
          position: "absolute",
          left: { xs: "10px", sm: "7.5%", md: "10%" },
          bottom: "36px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          zIndex: 2,
        }}
      >
        {/* Chimney */}
        <Box
          sx={{
            position: "absolute",
            top: "12px",
            right: "36px",
            width: "20px",
            height: "42px",
            backgroundColor: COLORS.primary,
            borderRadius: "3px 3px 0 0",
            zIndex: 1,
          }}
        />

        {/* Tall Roof */}
        <Box
          sx={{
            width: 0,
            height: 0,
            borderLeft: "108px solid transparent",
            borderRight: "108px solid transparent",
            borderBottom: `74px solid ${COLORS.green}`,
            position: "relative",
            zIndex: 2,
          }}
        />

        {/* Tall House Body */}
        <Box
          sx={{
            width: "184px",
            height: "158px",
            backgroundColor: COLORS.paleGreen,
            border: `2px solid ${COLORS.primary}`,
            borderBottom: "none",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            pt: 2.2,
            px: 2.4,
            position: "relative",
          }}
        >
          {/* Upper Floor Windows */}
          <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
            {[0, 1].map((win) => (
              <Box
                key={win}
                sx={{
                  width: "36px",
                  height: "36px",
                  backgroundColor: COLORS.white,
                  border: `1.5px solid ${COLORS.primary}`,
                  borderRadius: "4px",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "2px",
                  p: "3px",
                }}
              >
                <Box sx={{ backgroundColor: COLORS.paleGreen }} />
                <Box sx={{ backgroundColor: COLORS.paleGreen }} />
                <Box sx={{ backgroundColor: COLORS.paleGreen }} />
                <Box sx={{ backgroundColor: COLORS.paleGreen }} />
              </Box>
            ))}
          </Box>

          {/* Ground Floor Door & Side Window */}
          <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", width: "100%" }}>
            <Box
              sx={{
                width: "34px",
                height: "36px",
                backgroundColor: COLORS.white,
                border: `1.5px solid ${COLORS.primary}`,
                mb: 4.2,
                borderRadius: "4px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "2px",
                p: "3px",
              }}
            >
              <Box sx={{ backgroundColor: COLORS.paleGreen }} />
              <Box sx={{ backgroundColor: COLORS.paleGreen }} />
              <Box sx={{ backgroundColor: COLORS.paleGreen }} />
              <Box sx={{ backgroundColor: COLORS.paleGreen }} />
            </Box>

            {/* Tall Front Door */}
            <Box
              sx={{
                width: "48px",
                height: "88px",
                backgroundColor: COLORS.primary,
                borderRadius: "6px 6px 0 0",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                pr: 0.9,
              }}
            >
              <Box
                sx={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  backgroundColor: COLORS.lightGreen,
                }}
              />
            </Box>

            <Box
              sx={{
                width: "34px",
                height: "36px",
                backgroundColor: COLORS.white,
                border: `1.5px solid ${COLORS.primary}`,
                mb: 4.2,
                borderRadius: "4px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "2px",
                p: "3px",
              }}
            >
              <Box sx={{ backgroundColor: COLORS.paleGreen }} />
              <Box sx={{ backgroundColor: COLORS.paleGreen }} />
              <Box sx={{ backgroundColor: COLORS.paleGreen }} />
              <Box sx={{ backgroundColor: COLORS.paleGreen }} />
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Swaying Grass Tufts in Wind */}
      {[
        { left: { xs: "202px", sm: "calc(7.5% + 192px)", md: "calc(10% + 192px)" }, delay: 0 },
        { left: { xs: "212px", sm: "calc(7.5% + 202px)", md: "calc(10% + 202px)" }, delay: 0.4 },
      ].map((grass, i) => (
        <Box
          key={i}
          component={motion.div}
          animate={{ rotate: [-8, 12, -8] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: grass.delay, ease: "easeInOut" }}
          sx={{
            position: "absolute",
            left: grass.left,
            bottom: "36px",
            width: "4px",
            height: "15px",
            borderRadius: "4px 4px 0 0",
            backgroundColor: COLORS.primary,
            transformOrigin: "bottom center",
            zIndex: 2,
          }}
        />
      ))}

      {/* Homeowner Handing Over Devices When Truck Stops */}
      <Box
        component={motion.div}
        animate={{
          x: [-14, -14, 18, 18, -14, -14],
          opacity: [0, 0, 1, 1, 0, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          times: [0, 0.25, 0.29, 0.54, 0.59, 1],
          ease: "easeInOut",
        }}
        sx={{
          position: "absolute",
          left: { xs: "200px", sm: "calc(7.5% + 190px)", md: "calc(10% + 190px)" },
          bottom: "36px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          zIndex: 3,
        }}
      >
        <Box sx={{ width: "16px", height: "16px", borderRadius: "50%", backgroundColor: COLORS.text, mb: "2px" }} />
        <Box sx={{ width: "21px", height: "34px", borderRadius: "5px 5px 2px 2px", backgroundColor: COLORS.muted }} />
      </Box>

      {/* Devices: Visible at Doorstep -> Fly Into Truck Cargo Box -> Immediately Hidden Once Collected */}
      {devices.map((item) => (
        <Box
          key={item.label}
          component={motion.div}
          animate={{
            x: [0, 0, 105, 165, 0, 0],
            y: [0, 0, -52, -24, 0, 0],
            opacity: [1, 1, 1, 0, 0, 1],
            scale: [1, 1, 1.08, 0.5, 0.5, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            times: item.times,
            ease: "easeInOut",
          }}
          sx={{
            position: "absolute",
            left: { xs: "204px", sm: "calc(7.5% + 194px)", md: "calc(10% + 194px)" },
            bottom: item.startBottom,
            px: 1.1,
            py: 0.35,
            backgroundColor: COLORS.text,
            color: COLORS.lightGreen,
            border: `1px solid ${COLORS.primary}`,
            borderRadius: "4px",
            fontSize: "11px",
            fontWeight: 600,
            zIndex: 4,
            boxShadow: "0 3px 8px rgba(0,0,0,0.12)",
            pointerEvents: "none",
          }}
        >
          {item.label}
        </Box>
      ))}

      {/* Extra-Large Full-Screen Left-to-Right BismiScrap Truck */}
      <Box
        component={motion.div}
        animate={{
          left: ["-360px", "41%", "41%", "105vw"],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          times: [0, 0.28, 0.62, 1],
          ease: "easeInOut",
        }}
        sx={{
          position: "absolute",
          bottom: "36px",
          display: "flex",
          alignItems: "flex-end",
          zIndex: 5,
        }}
      >
        {/* Extra-Large Cargo Box */}
        <Box
          sx={{
            width: { xs: "184px", sm: "224px" },
            height: { xs: "92px", sm: "106px" },
            background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.green} 100%)`,
            borderRadius: "12px 6px 0 6px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: `2.5px solid ${COLORS.text}`,
            px: 1.5,
          }}
        >
          <Typography sx={{ fontSize: { xs: "17px", sm: "20px" }, fontWeight: 700, color: COLORS.white, letterSpacing: "0.8px", lineHeight: 1.1 }}>
            BismiScrap
          </Typography>
          <Box sx={{ mt: 0.8, px: 1.3, py: 0.3, borderRadius: "4px", backgroundColor: COLORS.lightGreen }}>
            <Typography sx={{ fontSize: { xs: "10px", sm: "11px" }, fontWeight: 700, color: COLORS.text }}>
              E-Waste Pickup
            </Typography>
          </Box>
        </Box>

        {/* Extra-Large Cabin Facing Right */}
        <Box
          sx={{
            width: { xs: "54px", sm: "66px" },
            height: { xs: "58px", sm: "68px" },
            backgroundColor: COLORS.white,
            border: `2.5px solid ${COLORS.text}`,
            borderLeft: "none",
            borderRadius: "0 14px 6px 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            pr: 1,
          }}
        >
          <Box
            sx={{
              width: { xs: "22px", sm: "28px" },
              height: { xs: "22px", sm: "28px" },
              backgroundColor: COLORS.paleGreen,
              border: `1.5px solid ${COLORS.primary}`,
              borderRadius: "4px 10px 4px 4px",
              mb: 1.6,
            }}
          />
        </Box>

        {/* Extra-Large Spinning Wheels */}
        {[34, 204].map((leftPos) => (
          <Box
            key={leftPos}
            component={motion.div}
            animate={{ rotate: [0, 360, 360, 1080] }}
            transition={{ duration: 18, repeat: Infinity, times: [0, 0.28, 0.62, 1], ease: "linear" }}
            sx={{
              position: "absolute",
              bottom: "-14px",
              left: `${leftPos}px`,
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              backgroundColor: COLORS.text,
              border: `3.5px solid ${COLORS.lightGreen}`,
            }}
          />
        ))}
      </Box>

      {/* Edge-to-Edge Full-Screen Road */}
      <Box
        sx={{
          position: "absolute",
          bottom: "16px",
          left: 0,
          right: 0,
          height: "8px",
          backgroundColor: COLORS.text,
          overflow: "hidden",
        }}
      >
        <Box
          component={motion.div}
          animate={{ x: [-40, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          sx={{
            width: "200%",
            height: "2px",
            mt: "3px",
            backgroundImage:
              "repeating-linear-gradient(90deg, #83ff9c 0px, #83ff9c 14px, transparent 14px, transparent 28px)",
          }}
        />
      </Box>
    </Box>
  );
};

// ==================== MAIN COMPONENT ====================

const WhatWeBuy = () => {
  return (
    <Box sx={{ width: "100%", overflow: "hidden", backgroundColor: COLORS.white }}>
      {/* ==================== HERO SECTION ==================== */}
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        sx={{
          width: "100%",
          background: "linear-gradient(125deg, #e9fbea 0%, #d9f8de 52%, #f5fff6 100%)",
          pt: { xs: 4, sm: 5, md: 6 },
          pb: 0,
          boxSizing: "border-box",
        }}
      >
        <Box
          sx={{
            px: { xs: 2, sm: 3.5, md: 6, lg: 8 },
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: { xs: 2.5, md: 4 },
          }}
        >
          <Box sx={{ maxWidth: "720px" }}>
            <Typography sx={{ fontSize: "13px", fontWeight: 600, letterSpacing: "1.8px", color: COLORS.green, mb: 1 }}>
              BISMISCRAP CATEGORIES
            </Typography>

            <Typography component="h1" sx={{ fontSize: { xs: "36px", sm: "46px", md: "58px", lg: "64px" }, lineHeight: 1.08, fontWeight: 700, letterSpacing: "-0.8px", color: COLORS.text, mb: 1.5 }}>
              What We Buy
            </Typography>

            <Typography sx={{ fontSize: { xs: "15px", sm: "16.5px", md: "18px" }, lineHeight: 1.7, color: COLORS.muted, fontWeight: 400 }}>
              We purchase damaged, broken, and non-working electronic devices in any condition. If it's electronic, it all has value.
            </Typography>
          </Box>

          {/* Right Side Recycle Symbol + Text */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.8,
              backgroundColor: COLORS.white,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: "18px",
              px: { xs: 2.2, sm: 2.6 },
              py: { xs: 1.6, sm: 2 },
              boxShadow: "0 8px 24px rgba(32, 166, 83, 0.08)",
              flexShrink: 0,
            }}
          >
            <Box
              component={motion.div}
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              sx={{
                width: { xs: "48px", sm: "56px" },
                height: { xs: "48px", sm: "56px" },
                borderRadius: "50%",
                backgroundColor: COLORS.paleGreen,
                border: `1.5px solid ${COLORS.primary}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={COLORS.primary} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
                <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
                <path d="m14 16-3 3 3 3" />
                <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
                <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" />
                <path d="m13.378 9.633 4.096 1.098 1.097-4.096" />
              </svg>
            </Box>

            <Box>
              <Typography sx={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1.2px", color: COLORS.primary, mb: 0.2 }}>
                RESPONSIBLE RECYCLING
              </Typography>
              <Typography sx={{ fontSize: { xs: "15px", sm: "16px" }, fontWeight: 700, color: COLORS.text, lineHeight: 1.25 }}>
                100% Eco-Friendly E-Waste
              </Typography>
              <Typography sx={{ fontSize: "12.5px", fontWeight: 400, color: COLORS.muted, mt: 0.2 }}>
                Safe dismantling & zero landfill waste
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Slow Full-Screen Edge-to-Edge Horizontal Truck Animation */}
        <ScreenWideTruckPickup />
      </Box>

      {/* ==================== CATEGORIES SECTION ==================== */}
      <Box sx={{ width: "100%", backgroundColor: COLORS.background, py: { xs: 4, sm: 5, md: 6.5 }, px: { xs: 2, sm: 3, md: 5, lg: 7 }, boxSizing: "border-box" }}>
        <Box sx={{ textAlign: "center", mb: { xs: 3, sm: 4 } }}>
          <Typography sx={{ fontSize: "13px", fontWeight: 600, letterSpacing: "1.8px", color: COLORS.primary, mb: 0.6 }}>
            WHAT WE ACCEPT
          </Typography>

          <Typography component="h2" sx={{ fontSize: { xs: "28px", sm: "34px", md: "42px" }, fontWeight: 700, color: COLORS.text }}>
            Electronic Items We Buy
          </Typography>

          <Typography sx={{ mt: 0.8, fontSize: { xs: "14.5px", sm: "16px" }, fontWeight: 400, color: COLORS.muted }}>
            We accept all types of old and damaged electronic products.
          </Typography>
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: { xs: 1.8, sm: 2.2 } }}>
          {categories.map((item, idx) => (
            <Box
              key={item.title}
              component={motion.div}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              whileHover={{ y: -5 }}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                borderRadius: "16px",
                backgroundColor: COLORS.white,
                border: `1px solid ${COLORS.border}`,
                boxShadow: "0 3px 10px rgba(32,166,83,0.04)",
                p: { xs: 2.2, sm: 2.5 },
                position: "relative",
                overflow: "hidden",
                transition: "border-color .25s ease, box-shadow .25s ease",
                "&:hover": {
                  borderColor: COLORS.primary,
                  boxShadow: "0 10px 24px rgba(32,166,83,0.1)",
                  "& .hover-bar": { width: "100%" },
                  "& .device-visual": { transform: "translateY(-3px) scale(1.04)" },
                },
              }}
            >
              <Box className="hover-bar" sx={{ position: "absolute", top: 0, left: 0, width: "26%", height: "3px", backgroundColor: COLORS.primary, transition: "width .3s ease" }} />

              <Box sx={{ mb: 1.4 }}>
                <Typography sx={{ display: "inline-block", px: 1.3, py: 0.35, borderRadius: "14px", backgroundColor: COLORS.paleGreen, color: COLORS.green, fontSize: "11px", fontWeight: 500, letterSpacing: "0.8px" }}>
                  {item.tag}
                </Typography>
              </Box>

              <Box className="device-visual" sx={{ width: "100%", height: "78px", borderRadius: "12px", background: "linear-gradient(135deg, #f3fcf5 0%, #e6f9ea 100%)", border: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "center", mb: 1.6, transition: "transform .3s ease" }}>
                <CategoryIllustration type={item.type} />
              </Box>

              <CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
                <Typography sx={{ fontSize: { xs: "18px", sm: "19px", md: "21px" }, fontWeight: 600, color: COLORS.text, lineHeight: 1.3, mb: 0.7 }}>
                  {item.title}
                </Typography>

                <Typography sx={{ fontSize: { xs: "14px", md: "15px" }, fontWeight: 400, color: COLORS.muted, lineHeight: 1.6 }}>
                  {item.description}
                </Typography>
              </CardContent>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ==================== WHY CHOOSE US ==================== */}
      <Box sx={{ width: "100%", py: { xs: 4.5, sm: 6, md: 7 }, px: { xs: 2, sm: 3 }, backgroundColor: "#edfaef", boxSizing: "border-box" }}>
        <Container maxWidth="lg" disableGutters>
          <Box sx={{ textAlign: "center", mb: { xs: 3, sm: 4 } }}>
            <Typography sx={{ fontSize: "13px", fontWeight: 600, letterSpacing: "1.8px", color: COLORS.primary, mb: 0.6 }}>
              WHY CHOOSE BISMISCRAP
            </Typography>

            <Typography component="h2" sx={{ fontSize: { xs: "28px", sm: "35px", md: "42px" }, fontWeight: 700, lineHeight: 1.15, color: COLORS.text, mb: 0.8 }}>
              Why Sell To Us?
            </Typography>

            <Typography sx={{ maxWidth: "580px", mx: "auto", fontSize: { xs: "14.5px", sm: "16px" }, fontWeight: 400, lineHeight: 1.65, color: COLORS.muted }}>
              We make selling your old electronics simple, secure, and rewarding.
            </Typography>
          </Box>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: { xs: 1.8, sm: 2.2 } }}>
            {benefits.map((benefit, idx) => (
              <Box
                key={benefit.title}
                component={motion.div}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                sx={{
                  backgroundColor: COLORS.white,
                  borderRadius: "16px",
                  p: { xs: 2.2, sm: 2.6 },
                  border: `1px solid ${COLORS.border}`,
                  borderLeft: `3.5px solid ${COLORS.primary}`,
                  transition: "all .25s ease",
                  "&:hover": {
                    borderColor: COLORS.primary,
                    boxShadow: "0 10px 24px rgba(32,166,83,0.1)",
                  },
                }}
              >
                <Typography sx={{ display: "inline-block", px: 1.3, py: 0.35, borderRadius: "6px", backgroundColor: COLORS.paleGreen, color: COLORS.primary, fontSize: "11px", fontWeight: 500, letterSpacing: "0.8px", mb: 1.4 }}>
                  {benefit.badge}
                </Typography>

                <Typography sx={{ fontSize: { xs: "18.5px", md: "20.5px" }, fontWeight: 600, color: COLORS.text, mb: 0.7 }}>
                  {benefit.title}
                </Typography>

                <Typography sx={{ fontSize: { xs: "14px", md: "15px" }, fontWeight: 400, lineHeight: 1.65, color: COLORS.muted }}>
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