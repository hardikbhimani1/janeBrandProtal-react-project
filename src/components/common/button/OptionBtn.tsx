import "../common.scss"
import { Box, Button } from "@mui/material"

interface IOptionBtn {
  title: string
  buttonWidth: string
  selected?: boolean
  disabled?: boolean
  onClick(e: any): void
}

export const OptionBtn = (props: IOptionBtn) => {
  const {
    title,
    buttonWidth,
    selected = false,
    disabled = false,
    onClick,
  } = props

  return (
    <Box width={buttonWidth}>
      <Button
        variant="contained"
        className={selected ? "OptionBtn" : "optionBtn unSelected"}
        sx={{
          height: "58px",
          width: "100%",
          fontSize: "16px",
          background: "transparent",
          border: "1px solid #000",
          fontFamily: "Barlow",
          letterSpacing: "0.1em",
          borderRadius: "4px",
          fontWeight: "400",
          boxShadow: "none",
          color: "#000",
          pointerEvents:(disabled) ? 'none' : 'auto', 
          "&:hover": {
            backgroundColor: "transparent",
            color: "#000",
          },
          "&:focus": {
            backgroundColor: "transparent",
            color: "#000",
          },
        }}
        onClick={(e: any) => {
          onClick(e)
        }}
      >
        {title}
      </Button>
    </Box>
  )
}
