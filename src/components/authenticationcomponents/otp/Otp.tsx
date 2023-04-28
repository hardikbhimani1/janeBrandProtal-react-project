import { Box, Grid, Typography } from '@mui/material';
import React, { useState, useEffect, useCallback } from 'react';
import OtpInput from 'react-otp-input';
import Navigation from '../../../Navigation';
import { NavigationProps, NavigationState } from '../../../Navigation.types';
import LoginService from '../../../services/LoginService';
import withRouter from '../../../withRouter';
import AuthLayout from '../../common/commonauthentication/AuthLayout';
import "./Otp.scss";
import { ApiError } from '../../../core/webservice/ApiError';
import { PrimaryBtn } from '../../common/button/PrimaryBtn';
import DrupalLoginService from '../../../services/DrupalLoginService';
import DrupalBrandUser from '../../../core/models/DrupalBrandUser';
import { showApiErrorMessage } from '../../common/customToast/CustomToast';
import Strings from '../../../core/utils/Strings';

interface IProps {
  router: NavigationProps;
  state: NavigationState;
  onLoginSuccess(): void;
}
function Otp(props: IProps) {
  let pIsOtpGenerated = false;
  if (props.router.location.state && props.router.location.state.Email) {
    pIsOtpGenerated = true;
  }

  const [isOtpGenerated, setIsOtpGenerated] =
    useState<boolean>(pIsOtpGenerated);

  const [OTP, setOTP] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [resendOtp, setResendOtp] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>(undefined);

  const moveCursorAtFirst = () => {
    document.getElementsByTagName("input")[0].focus();
  };

  useEffect(() => {
    if (!isOtpGenerated) {
      Navigation.toLogin(props.router);
      return;
    }
    moveCursorAtFirst();
  }, []);

  const keyDownHandler = useCallback(
    (event: any) => {
      if (event.key === "Enter") {
        submitHandler(event);
      }
    },
    [OTP]
  );

  useEffect(() => {
    document.addEventListener("keydown", keyDownHandler);
    return () => {
      console.log("keydown removeEventListener");
      document.removeEventListener("keydown", keyDownHandler);
    };
  }, [keyDownHandler]);

  const handleResendTapped = () => {
    setErrorMsg(undefined);
    setResendOtp(true);
    LoginService.sendAuthCodeByEmail(props.router.location.state.Email)
      .then((isOtpSent: boolean) => {
        console.log("OTP Resend Success");
        setOTP("");
        moveCursorAtFirst();
        setErrorMsg(Strings.RESEND_CODE_SUCCESS);
        setTimeout(() => {
          setErrorMsg(undefined);
        }, 5000);
      })
      .catch((error: ApiError) => {
        console.log("OTP Error");
        setErrorMsg(Strings.DEFAULT_ERROR_MSG);
      });
  };

  const submitHandler = (e: any): void => {
    e.preventDefault();
    setErrorMsg(undefined);
    setLoading(true);
    verifyOTP(OTP);
  };

  const verifyOTP = async (otp?: any): Promise<void> => {
    LoginService.verifyAuthCodeByEmail(props.router.location.state.Email, otp)
    .then((respData) => {
      const walletUserAccessToken = respData.accessToken
      DrupalLoginService.registerOrLoginMerchant(walletUserAccessToken)
          .then((brandUser: DrupalBrandUser) => {
            props.onLoginSuccess()
            Navigation.toWalletAfterAuthentication(props.router, true);
          }).catch((error: ApiError) => {
            console.error(error);
            setErrorMsg(error.message)
          });
    })
    .catch((apiError: ApiError) => {
      setLoading(false);
      setErrorMsg(apiError.message)
      setOTP("");
      moveCursorAtFirst();
    })
  };


  const otpSet = (otp: any): void => {
    setOTP(otp);
  };

  if (!isOtpGenerated) return null;

  const errorMsgColor = (errorMsg && errorMsg === Strings.RESEND_CODE_SUCCESS) ? 'green' : '#ff3a00'
  const isWrongOtpEntered = (!errorMsg || (errorMsg && errorMsg === Strings.RESEND_CODE_SUCCESS)) ? false : true
  return (
    <AuthLayout>
      <Box className="loginBox otp" sx={{ textAlign: "left", width: "100%" }}>
        <Typography
          variant="h2"
          sx={{
            fontFamily: "Bebas",
            letterSpacing: "0.1em",
            fontWeight: "400",
            marginBottom: "5px",
            fontSize: "46px",
            color: "#000",
          }}
        >
          ENTER CODE
        </Typography>
        <Typography
          sx={{
            fontFamily: "Barlow",
            fontWeight: "400",
            letterSpacing: "0.1em",
            marginBottom: "43px",
            fontSize: "18px",
            color: "#000",
          }}
        >
          Check your email for a 4 digit code
        </Typography>
        <Box sx={{ marginBottom: "22px" }} className="otp-in">
          <OtpInput
            value={OTP}
            onChange={(otp: any) => {
              setErrorMsg(undefined)
              otpSet(otp)
            }}
            containerStyle={{}}
            inputStyle={{
              margin: "0",
              backgroundColor: "#fff",
              width: "100%",
              height: "80px",
              maxWidth: "98px",
              color: "#000",
              borderRadius: 10,
              fontSize: 24,
              fontFamily: "Bebas",
              fontWeight: "400",
              marginRight: isWrongOtpEntered ? "22px" : "22px",
              border: isWrongOtpEntered
                ? "1px solid #ff0000"
                : "1px solid #000",
            }}
            inputType="number"
            shouldAutoFocus={true}
            renderInput={(props: any) => (
              <input
                {...props}
                // style={{display:"flex",justifyContent:"space-between"}}
                className={isWrongOtpEntered ? "otpbdr" : "otpcls"}
              />
            )}
          />
          </Box>

        <Grid md={12}>
          <div className="resendWrapper">
            Didn’t receive the code?
            <span
              className="resend"
              onClick={(e) => {
                handleResendTapped();
              }}
            >
              Resend
            </span>
          </div>
        </Grid>
        <Grid md={12}>
          <Box margin="10px 10px 0 0">
            {errorMsg && (
              <Typography
                className="alertText"
                sx={{ color: `${errorMsgColor}` }}
              >
                {errorMsg}
              </Typography>
            )}
          </Box>
        </Grid>

        {/* <Typography
          sx={{
            fontFamily: "Barlow",
            fontWeight: "400",
            letterSpacing: "0.1em",
            fontSize: "20px",
            color: "#969696",
          }}>
          Didn’t receive the code?{" "}
          <Link href="#" underline="always" color="inherit" sx={{ color: "#000", fontWeight: "600" }}>
            Resend
          </Link>
        </Typography> */}

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "69px",
          }}
          className="actionBox"
        >
          <PrimaryBtn
            buttonWidth="198px"
            disabled={OTP.length != 4}
            label="Continue"
            onClick={submitHandler}
            loading={loading}
          />
        </Box>
      </Box>
    </AuthLayout>
  );
}

export default withRouter(Otp);
