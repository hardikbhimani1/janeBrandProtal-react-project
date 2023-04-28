import { Box, Typography } from "@mui/material";
import React, { useState } from "react";
import Navigation from "../../../Navigation";
import { NavigationProps, NavigationState } from "../../../Navigation.types";
import withRouter from "../../../withRouter";
import AuthLayout from "../../common/commonauthentication/AuthLayout";
import { InputField } from "../../common/inputfield/InputField";
import "./login.scss";
import LoginService from "../../../services/LoginService";
import { ApiError } from "../../../core/webservice/ApiError";
import { PrimaryBtn } from "../../common/button/PrimaryBtn";
import GeneralUtils from '../../../core/utils/GeneralUtils';
import { hideMessage, showApiErrorMessage } from "../../common/customToast/CustomToast";

interface IProps {
  router: NavigationProps;
  states: NavigationState;
}

function Login(props: IProps) {
  const [email, setEmail] = useState<string>("");
  const [emailError, setEmailError] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);

  const validateEmail = (val: any): void => {
    setEmail(val);
    if (!GeneralUtils.isValidEmailId(val)) {
      setEmailError(true);
    } else {
      setEmailError(false);
    }
  };

  function loginApiCall() {
    hideMessage()
    LoginService.sendAuthCodeByEmail(email)
      .then((isOtpSent: boolean) => {
        if (isOtpSent) {
          Navigation.toOtp(props.router,{Email:email});
        }
      })
      .catch((error: ApiError) => {
        setLoading(false);
        showApiErrorMessage(error)
      });
  }

  const submitHandler = (e: any) => {
    e.preventDefault();
    setLoading(true);
    loginApiCall();
    // setTimeout(() => {
    //   setLoading(false);
    //   Navigation.toOtp(props.router,{Email:email});
    // }, 3000);
  };

  function validateForm() {
    return email.length > 0 && GeneralUtils.isValidEmailId(email)
  }

  return (
    <AuthLayout>
      <Box className="loginBox" sx={{ textAlign: "left", width: "100%" }}>
        <Typography
          variant="h2"
          sx={{
            fontFamily: "Bebas",
            letterSpacing: "0.1em",
            fontWeight: "400",
            marginBottom: "49px",
            fontSize: "46px",
            color: "#000",
          }}
        >
          WELCOME
        </Typography>
        <InputField
          fieldLabel="ENTER YOUR EMAIL"
          placeholder="your email address"
          value={email}
          onChange={(val: any) => {
            validateEmail(val)
          }}
          onEnterTapped={(e: any) => {
            if (validateForm()) {
              submitHandler(e)
            }
         }}
        />
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "66px",
          }}
          className="actionBox"
        >
          <PrimaryBtn
            buttonWidth="198px"
            disabled={emailError ? true : false}
            label="Continue"
            onClick={submitHandler}
            loading={loading}
          />
        </Box>
      </Box>
    </AuthLayout>
  );
}

export default withRouter(Login);
