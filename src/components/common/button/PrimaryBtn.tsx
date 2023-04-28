import { Box, Button } from "@mui/material";
import "../common.scss";
import loader from "../../../statics/images/loading-gif.gif";
export const PrimaryBtn = (props: any) => {
  const flag = props.loading;

  return (
    <Box width={props.buttonWidth}>
      <Button
        variant="contained"
        className="PrimaryBtn"
        {...props}
        sx={{
          height: "58px",
          display: "flex",
          alignItems: "center",
          width: "100%",
          fontSize: "20px",
          background: "#000",
          fontFamily: "Bebas",
          letterSpacing: "0.1em",
          fontWeight: "400",
          boxShadow: "none",
          color: "#fff",
          '&:hover': {
            backgroundColor: '#000',
            color: '#fff',
          },
          '&:focus': {
            backgroundColor: '#000',
            color: '#fff',
          }
        }}
      >
        {flag ? (
          <>
            {`Please wait `}
            <img src={loader} className="buttonLoader" />
          </>
        ) : (
          props.label
        )}
      </Button>
    </Box>
  );
};