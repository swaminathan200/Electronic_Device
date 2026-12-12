import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Modal,
  IconButton,
  Fade,
  Backdrop,
} from "@mui/material";
import { motion } from "framer-motion";
import RecyclingIcon from "@mui/icons-material/Recycling";
import EnergySavingsLeafIcon from "@mui/icons-material/EnergySavingsLeaf";
import PublicIcon from "@mui/icons-material/Public";
import OpenInFullIcon from "@mui/icons-material/OpenInFull";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import SouthIcon from "@mui/icons-material/South";

const images = [
  { src: "/images/waste/no.3.webp", featured: true },
  { src: "/images/waste/no.4.webp", featured: false },
  { src: "/images/waste/no.5.webp", featured: false },
  { src: "/images/waste/no.6.webp", featured: false },
  { src: "/images/waste/no.7.webp", featured: false },
  { src: "/images/waste/no.8.webp", featured: true },
  { src: "/images/waste/no.9.webp", featured: false },
  { src: "/images/waste/no.10.webp", featured: false },
  { src: "/images/waste/no.11.webp", featured: false },
  { src: "/images/waste/no.12.webp", featured: false },
  { src: "/images/waste/no.13.webp", featured: false },
  { src: "/images/waste/no.14.webp", featured: true },
   { src: "/images/waste/no.15.webp", featured: false },
    { src: "/images/waste/no.16.webp", featured: false },
     { src: "/images/waste/no.17.webp", featured: false },
];

function Product() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleOpen = (index) => setSelectedIndex(index);
  const handleClose = () => setSelectedIndex(null);

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  return (
    <Box
      sx={{
        background: "#ffffff",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      {/* NEW HERO SECTION: CENTERED EDITORIAL + PANORAMIC 3-CARD SHOWCASE */}
      <Box
        sx={{
          pt: { xs: 8, md: 11 },
          pb: { xs: 8, md: 12 },
          background:
            "radial-gradient(circle at 50% 0%, #e3f8ec 0%, #f5fcf8 55%, #ffffff 100%)",
          borderBottom: "1px solid #e2f2e9",
          position: "relative",
        }}
      >
        <Container maxWidth="lg">
          {/* TOP CENTERED TEXT */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            sx={{
              textAlign: "center",
              maxWidth: 740,
              mx: "auto",
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                px: 2.2,
                py: 0.6,
                borderRadius: 50,
                background: "#ffffff",
                border: "1px solid #cde9d9",
                color: "#20a653",
                mb: 2.5,
              }}
            >
              <RecyclingIcon sx={{ fontSize: 17 }} />
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: 1.5,
                }}
              >
                ELECTRONIC SCRAP & RECOVERY
              </Typography>
            </Box>

            <Typography
              component="h1"
              sx={{
                fontSize: "clamp(2.2rem, 4.6vw, 3.6rem)",
                fontWeight: 600,
                lineHeight: 1.2,
                letterSpacing: "-0.015em",
                color: "#143d29",
              }}
            >
              Giving Discarded{" "}
              <Box component="span" sx={{ color: "#20a653" }}>
                Electronics
              </Box>{" "}
              a Second Purpose
            </Typography>

            <Typography
              sx={{
                mt: 2.2,
                color: "#527360",
                fontSize: { xs: 15, md: 17 },
                fontWeight: 400,
                lineHeight: 1.8,
                maxWidth: 610,
                mx: "auto",
              }}
            >
              Explore our complete visual collection of gathered electronic
              scrap—from circuit boards and dismantled systems to everyday
              appliances ready for responsible recycling.
            </Typography>

            <Box sx={{ mt: 3.5 }}>
              <Box
                component="a"
                href="#scrap-gallery"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  px: 3.8,
                  py: 1.5,
                  borderRadius: 50,
                  background: "#20a653",
                  color: "#ffffff",
                  fontWeight: 500,
                  fontSize: 15,
                  textDecoration: "none",
                  boxShadow: "0 8px 22px rgba(32, 166, 83, 0.22)",
                  transition: "0.3s",
                  "&:hover": {
                    background: "#188f45",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                View Full Gallery
                <SouthIcon sx={{ fontSize: 17 }} />
              </Box>
            </Box>
          </Box>

          {/* PANORAMIC 3-IMAGE FEATURED STRIP */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            sx={{
              mt: { xs: 6, md: 7 },
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
              gap: { xs: 2, md: 3 },
              alignItems: "center",
            }}
          >
            <Box
              component="img"
              src={images[0].src}
              alt=""
              sx={{
                width: "100%",
                height: { xs: 190, md: 230 },
                objectFit: "cover",
                borderRadius: 3.5,
                border: "4px solid #ffffff",
                boxShadow: "0 12px 30px rgba(20, 61, 41, 0.08)",
              }}
            />
            <Box
              component="img"
              src={images[3].src}
              alt=""
              sx={{
                width: "100%",
                height: { xs: 210, md: 270 },
                objectFit: "cover",
                borderRadius: 3.5,
                border: "4px solid #ffffff",
                boxShadow: "0 16px 36px rgba(32, 166, 83, 0.14)",
              }}
            />
            <Box
              component="img"
              src={images[5].src}
              alt=""
              sx={{
                width: "100%",
                height: { xs: 190, md: 230 },
                objectFit: "cover",
                borderRadius: 3.5,
                border: "4px solid #ffffff",
                boxShadow: "0 12px 30px rgba(20, 61, 41, 0.08)",
              }}
            />
          </Box>

          {/* CLEAN HORIZONTAL METRICS BAR */}
          <Box
            sx={{
              mt: { xs: 5, md: 6 },
              py: 2.5,
              px: 3,
              borderRadius: 3,
              background: "#ffffff",
              border: "1px solid #d9eee2",
              boxShadow: "0 6px 24px rgba(20, 61, 41, 0.04)",
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
              gap: 2,
              textAlign: "center",
            }}
          >
            {[
              { value: "12+ Material Types", label: "Collected & Sorted" },
              { value: "100% Eco-Friendly", label: "Safe Recovery Process" },
              { value: "Zero Landfill", label: "Sustainable Disposal Goal" },
            ].map((item, idx) => (
              <Box
                key={idx}
                sx={{
                  borderRight: {
                    xs: "none",
                    sm: idx < 2 ? "1px solid #e4f3eb" : "none",
                  },
                  borderBottom: {
                    xs: idx < 2 ? "1px solid #e4f3eb" : "none",
                    sm: "none",
                  },
                  pb: { xs: idx < 2 ? 1.5 : 0, sm: 0 },
                }}
              >
                <Typography
                  sx={{ fontSize: 17, fontWeight: 600, color: "#143d29" }}
                >
                  {item.value}
                </Typography>
                <Typography
                  sx={{ fontSize: 13, fontWeight: 400, color: "#618270", mt: 0.3 }}
                >
                  {item.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* UNIFIED BENTO GALLERY SECTION (NO CATEGORY SEPARATION) */}
      <Box
        id="scrap-gallery"
        sx={{
          py: { xs: 8, md: 12 },
          background: "#ffffff",
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ textAlign: "center", mb: { xs: 5, md: 6 } }}>
            <Typography
              sx={{
                color: "#20a653",
                fontWeight: 500,
                letterSpacing: 2.5,
                fontSize: 12,
                mb: 1,
              }}
            >
              MATERIAL INVENTORY
            </Typography>
            <Typography
              sx={{
                color: "#143d29",
                fontWeight: 600,
                fontSize: "clamp(1.75rem, 3.2vw, 2.4rem)",
              }}
            >
              Scrap Collection Gallery
            </Typography>
            <Typography
              sx={{
                color: "#618270",
                maxWidth: 560,
                mx: "auto",
                mt: 1.5,
                fontSize: 15,
                fontWeight: 400,
                lineHeight: 1.7,
              }}
            >
              Click any image to view it in full screen.
            </Typography>
          </Box>

          {/* ASYMMETRIC BENTO GRID */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
              },
              gridAutoRows: { xs: "240px", md: "235px" },
              gap: { xs: 2.5, md: 3 },
            }}
          >
            {images.map((item, index) => (
              <Box
                key={index}
                component={motion.div}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 4) * 0.06,
                }}
                onClick={() => handleOpen(index)}
                sx={{
                  gridColumn: {
                    xs: "span 1",
                    md: item.featured ? "span 2" : "span 1",
                  },
                  gridRow: {
                    xs: "span 1",
                    md: item.featured ? "span 2" : "span 1",
                  },
                  position: "relative",
                  borderRadius: 3.5,
                  overflow: "hidden",
                  cursor: "pointer",
                  bgcolor: "#f0f9f4",
                  border: "1px solid #d9eee2",
                  boxShadow: "0 4px 16px rgba(20, 61, 41, 0.04)",
                  transition: "box-shadow 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 12px 28px rgba(32, 166, 83, 0.14)",
                  },
                  "&:hover img": {
                    transform: "scale(1.05)",
                  },
                  "&:hover .expand-btn": {
                    opacity: 1,
                    transform: "scale(1)",
                  },
                }}
              >
                <Box
                  component="img"
                  src={item.src}
                  alt=""
                  loading="lazy"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.55s ease",
                  }}
                />

                {/* SUBTLE ZOOM BUTTON */}
                <Box
                  className="expand-btn"
                  sx={{
                    position: "absolute",
                    bottom: 14,
                    right: 14,
                    width: 36,
                    height: 36,
                    borderRadius: 2,
                    bgcolor: "rgba(255, 255, 255, 0.92)",
                    color: "#143d29",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: { xs: 0.9, md: 0 },
                    transform: { xs: "scale(1)", md: "scale(0.9)" },
                    transition: "0.25s ease",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                >
                  <OpenInFullIcon sx={{ fontSize: 16 }} />
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* LIGHT PROCESS / INFO SECTION */}
      <Box
        sx={{
          py: { xs: 8, md: 11 },
          background: "#f4fbf7",
          borderTop: "1px solid #ddf0e5",
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 6 }}>
            <Typography
              sx={{
                color: "#20a653",
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: 2.5,
                mb: 1,
              }}
            >
              SUSTAINABLE WORKFLOW
            </Typography>
            <Typography
              sx={{
                color: "#143d29",
                fontSize: "clamp(1.7rem, 3.2vw, 2.4rem)",
                fontWeight: 600,
              }}
            >
              How We Handle E-Waste
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 3,
            }}
          >
            {[
              {
                step: "01",
                icon: <RecyclingIcon />,
                title: "Sort & Dismantle",
                desc: "Categorizing monitors, PCBs, wiring, and heavy electrical units for targeted material recovery.",
              },
              {
                step: "02",
                icon: <EnergySavingsLeafIcon />,
                title: "Component Reuse",
                desc: "Extracting working chips, motors, and hardware parts so they can serve a second lifecycle.",
              },
              {
                step: "03",
                icon: <PublicIcon />,
                title: "Eco-Safe Refining",
                desc: "Processing non-reusable metals and plastics responsibly without soil or air contamination.",
              },
            ].map((item, idx) => (
              <Box
                key={idx}
                sx={{
                  p: 4,
                  borderRadius: 3.5,
                  bgcolor: "#ffffff",
                  border: "1px solid #d9eee2",
                  position: "relative",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 26px rgba(32, 166, 83, 0.08)",
                  },
                }}
              >
                <Typography
                  sx={{
                    position: "absolute",
                    top: 20,
                    right: 24,
                    fontSize: 28,
                    fontWeight: 500,
                    color: "#d4eddf",
                  }}
                >
                  {item.step}
                </Typography>

                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: 2.5,
                    bgcolor: "#e6f8ed",
                    color: "#20a653",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 2.5,
                    "& svg": { fontSize: 26 },
                  }}
                >
                  {item.icon}
                </Box>

                <Typography
                  sx={{
                    fontSize: 19,
                    fontWeight: 600,
                    color: "#143d29",
                    mb: 1,
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    color: "#5c7a69",
                    fontSize: 14.5,
                    fontWeight: 400,
                    lineHeight: 1.8,
                  }}
                >
                  {item.desc}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* LIGHT FOOTER BANNER */}
      <Box
        sx={{
          py: { xs: 7, md: 9 },
          background: "linear-gradient(135deg, #e3f7eb 0%, #d2f2df 100%)",
          borderTop: "1px solid #c6ebd5",
          textAlign: "center",
          color: "#143d29",
        }}
      >
        <Container maxWidth="md">
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
            }}
          >
            Ready to Dispose Electronic Scrap Responsibly?
          </Typography>
          <Typography
            sx={{
              color: "#4a6e5b",
              mt: 1.5,
              fontSize: 15,
              fontWeight: 400,
              maxWidth: 540,
              mx: "auto",
              lineHeight: 1.8,
            }}
          >
            Every circuit board and cable recycled today prevents toxic waste
            tomorrow.
          </Typography>
        </Container>
      </Box>

      {/* LIGHTBOX MODAL */}
      <Modal
        open={selectedIndex !== null}
        onClose={handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 250,
            sx: {
              backgroundColor: "rgba(244, 251, 247, 0.92)",
              backdropFilter: "blur(6px)",
            },
          },
        }}
      >
        <Fade in={selectedIndex !== null}>
          <Box
            onClick={handleClose}
            sx={{
              position: "fixed",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: { xs: 2, md: 4 },
              outline: "none",
            }}
          >
            {selectedIndex !== null && images[selectedIndex] && (
              <Box
                onClick={(e) => e.stopPropagation()}
                sx={{
                  position: "relative",
                  maxWidth: 900,
                  width: "100%",
                  bgcolor: "#ffffff",
                  borderRadius: 3.5,
                  overflow: "hidden",
                  border: "1px solid #d1ebdc",
                  boxShadow: "0 20px 50px rgba(20, 61, 41, 0.14)",
                }}
              >
                <IconButton
                  onClick={handleClose}
                  sx={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    bgcolor: "rgba(255,255,255,0.9)",
                    color: "#143d29",
                    zIndex: 10,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    "&:hover": { bgcolor: "#20a653", color: "#fff" },
                  }}
                >
                  <CloseIcon />
                </IconButton>

                <IconButton
                  onClick={handlePrev}
                  sx={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    bgcolor: "rgba(255,255,255,0.9)",
                    color: "#143d29",
                    zIndex: 10,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    "&:hover": { bgcolor: "#20a653", color: "#fff" },
                  }}
                >
                  <ArrowBackIosNewIcon fontSize="small" />
                </IconButton>

                <IconButton
                  onClick={handleNext}
                  sx={{
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    bgcolor: "rgba(255,255,255,0.9)",
                    color: "#143d29",
                    zIndex: 10,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    "&:hover": { bgcolor: "#20a653", color: "#fff" },
                  }}
                >
                  <ArrowForwardIosIcon fontSize="small" />
                </IconButton>

                <Box
                  component="img"
                  src={images[selectedIndex].src}
                  alt=""
                  sx={{
                    width: "100%",
                    maxHeight: "78vh",
                    objectFit: "contain",
                    display: "block",
                    bgcolor: "#f7fcfa",
                  }}
                />

                <Box
                  sx={{
                    px: 3,
                    py: 1.5,
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    bgcolor: "#ffffff",
                    borderTop: "1px solid #e6f4ec",
                  }}
                >
                  <Typography
                    sx={{ color: "#4e705d", fontSize: 13, fontWeight: 500 }}
                  >
                    {selectedIndex + 1} / {images.length}
                  </Typography>
                </Box>
              </Box>
            )}
          </Box>
        </Fade>
      </Modal>
    </Box>
  );
}

export default Product;