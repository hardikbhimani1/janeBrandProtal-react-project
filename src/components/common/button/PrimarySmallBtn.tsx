import { Button } from "@mui/material";
import "../common.scss";
import loader from "../../../statics/images/loading-gif.gif";
import { Box } from "@mui/system";
export const PrimarySmallBtn = (props: any) => {
  const flag = props.loading;

  return (
    <Box width={props.buttonWidth}>
      <Button
        variant="contained"
        className="PrimarySmallBtn"
        {...props}
        sx={{
          height: "40px",
          width: "100%",
          fontSize: "16px",
          background: "#000",
          border: "1px solid #000",
          fontFamily: "Bebas",
          letterSpacing: "0.1em",
          fontWeight: "400",
          borderRadius:"4px",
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