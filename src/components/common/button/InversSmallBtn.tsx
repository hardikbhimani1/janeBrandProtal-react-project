import { Button } from "@mui/material";
import "../common.scss";
import loader from "../../../statics/images/loading-gif.gif";
import { Box } from "@mui/system";
export const InversSmallBtn = (props: any) => {
  const flag = props.loading;

  return (
    <Box width={props.buttonWidth}>
      <Button
        variant="contained"
        className="InversSmallBtn"
        {...props}
        sx={{
          height: "40px",
          width: "100%",
          fontSize: "14px",
          background: "#fff",
          border: "1px solid #000",
          fontFamily: "Bebas",
          letterSpacing: "0.1em",
          fontWeight: "400",
          boxShadow: "none",
          color: "#000",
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