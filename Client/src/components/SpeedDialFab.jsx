import React from "react";
import { Box, SpeedDial, SpeedDialAction } from "@mui/material";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PhoneIcon from "@mui/icons-material/Phone";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";

// Change these to real links
const WHATSAPP_NUMBER = "919600351903"; // no +, country code + number
const DEFAULT_WA_TEXT = encodeURIComponent("Hello! I want to know about kiosks.");
const CALL_NUMBER = "918122695225";
const FACEBOOK_URL = "https://www.facebook.com/share/17VFfSYP6C";
const INSTAGRAM_URL = "https://www.instagram.com/krishna_engineering._/";

export default function SpeedDialFab() {
  const handleWhatsApp = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_WA_TEXT}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCall = () => {
    window.location.href = `tel:${CALL_NUMBER}`;
  };

  const handleFacebook = () => {
    window.open(FACEBOOK_URL, "_blank", "noopener,noreferrer");
  };

  const handleInstagram = () => {
    window.open(INSTAGRAM_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <Box
      sx={{
        position: "fixed",
        zIndex: 1300,
        bottom: { xs: 16, sm: 20 },
        right: { xs: 16, sm: 20 },
      }}
    >
      <SpeedDial
        ariaLabel="Contact options"
        FabProps={{
          color: "success",
          sx: { bgcolor: "#25D366", "&:hover": { bgcolor: "#1ebe5b" } },
          onClick: handleWhatsApp, // default click = WhatsApp
        }}
        icon={
          <SpeedDialIcon
            icon={<WhatsAppIcon sx={{ color: "#fff" }} />}
            openIcon={<WhatsAppIcon sx={{ color: "#fff" }} />}
          />
        }
        direction="up"
      >
        <SpeedDialAction
          key="Call"
          icon={<PhoneIcon />}
          tooltipTitle="Call"
          tooltipOpen
          onClick={handleCall}
        />
        <SpeedDialAction
          key="Instagram"
          icon={<InstagramIcon sx={{ color: "#E4405F" }} />}
          tooltipTitle="Instagram"
          tooltipOpen
          onClick={handleInstagram}
        />

        <SpeedDialAction
          key="Facebook"
          icon={<FacebookIcon sx={{ color: "#1877F2" }} />}
          tooltipTitle="Facebook"
          tooltipOpen
          onClick={handleFacebook}
        />
      </SpeedDial>
    </Box>
  );
}