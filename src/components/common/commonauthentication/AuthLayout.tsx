import { Box } from '@mui/system';
import React from 'react';
import HeaderLogo from '../headerlogo/HeaderLogo';
import heart from "../../../statics/svgs/heart.svg";
import { Typography } from '@mui/material';
export default function AuthLayout({ children }: any) {
  return (
    <Box className='authWrapper' sx={{
      height: "100vh",
      display: "flex",
    }}>
      <Box className="authLeft" sx={{
        background: "white", padding: "0 133px", width: "41vw", display: "flex",
        alignItems: "center"
      }}>
        <Box className="logoBox" sx={{ position: "absolute", left: "40px", top: "20px" }}>
          <HeaderLogo />
        </Box>
        {children}
      </Box>
      <Box className="authRight" sx={{ display: "flex", alignItems: "center",textAlign:"center",justifyContent:"center", background: "radial-gradient(84.86% 84.86% at 68.95% 88.43%, #55FFB8 0%, #55FFE0 100%)", width: "59vw" }}>
        <Box>
          <img src={heart} width="283" />
          <Typography sx={{
            fontFamily: 'Bebas',
            fontStyle: 'normal',
            fontWeight: 400,
            fontSize: "40px",
            lineHeight: "47px",
            color: "#fff",
            textAlign:"center",
            marginTop:"50px",
            letterSpacing: "0.05em"
          }}>CREATE AND MANAGE YOUR MERCHANT ACCOUNT</Typography>
        </Box>
      </Box>
    </Box>
  )
}