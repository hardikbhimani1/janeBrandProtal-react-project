import "../common.scss";
import { InputAdornment, TextField, Typography, styled } from "@mui/material";

type FieldType = "string" | "numeric" | "float" | "currency" | "percentage";

interface IInputField { 
  label?: string;
  fieldType?: FieldType;
  fieldLabel?: string;
  placeholder?: string;
  value?: string | number;
  helperText?: string;
  startAdornment?: any;
  endAdornment?: any;
  type?: React.HTMLInputTypeAttribute;
  marginLeft?: string;
  maxLength?: number;
  disabled?: boolean;
  onChange?(val: any): void;
  onEnterTapped?(e: any): void;
}

export const InputField = (props: IInputField) => {
  const {
    label = null, 
    fieldType = "string",
    fieldLabel = null,
    placeholder = null,
    helperText = null,
    startAdornment = null,
    endAdornment = null,
    type = "text",
    onChange = null,
    value = undefined,
    marginLeft = "0px",
    disabled = false,
    onEnterTapped = undefined,
  } = props;

  const pType =
    fieldType === "numeric" || fieldType === "float" || fieldType === "currency" || fieldType === "percentage"
      ? "number"
      : type;
  const pStartAdornment = fieldType == "currency" ? "$" : startAdornment;
  const pPlaceholder = fieldType == "currency" ? "0.00" : (fieldType == "percentage") ? "0.00%" :placeholder;

  const handleOnChange = (e: any) => {
    if (["numeric", "float", "currency", "percentage"].includes(fieldType)) {
      let regex = /^[0-9\b]+$/;
      if (["float", "currency", "percentage"].includes(fieldType)) {
        regex = /^\d+(\.\d{0,2})?$/;
      }
      console.log(e.target.value)
      console.log('regex.test(e.target.value) =>'+regex.test(e.target.value))
      if (e.target.value === "" || regex.test(e.target.value)) {
        const val = isNaN(e.target.valueAsNumber)
          ? undefined
          : e.target.valueAsNumber;
        if(fieldType !== "percentage") {
          onChange(val);
        } else if(e.target.valueAsNumber <= 100 || e.target.value === "") {
          onChange(val);
        }
      }
    } else {
      onChange(e.target.value);
    }
  };

  const renderStartAdornment = () => {
    if (!pStartAdornment) return null;
    return (
      <InputAdornment position="start">
        {pStartAdornment &&
        (typeof pStartAdornment === "string" ||
          pStartAdornment instanceof String) ? (
          <Typography variant="h6" className="textAdormentStyle">
            {pStartAdornment}
          </Typography>
        ) : (
          pStartAdornment
        )}
      </InputAdornment>
    );
  };

  const renderEndAdornment = () => {
    if (!endAdornment) return null;
    return (
      <InputAdornment position="end">
        {endAdornment &&
        (typeof endAdornment === "string" || endAdornment instanceof String) ? (
          <Typography variant="h6" className="textAdormentStyle">
            {endAdornment}
          </Typography>
        ) : (
          endAdornment
        )}
      </InputAdornment>
    );
  };

  return (
    <>
      <TextField
        label={label}
        variant="standard"
        className="inputField"
        sx={{ width: "100%", fontSize: "20px", marginLeft: marginLeft }}
        placeholder={pPlaceholder}
        value={value}
        helperText={helperText}
        type={pType}
        InputProps={{
          startAdornment: renderStartAdornment(),
          endAdornment: renderEndAdornment(),
        }}
        onChange={handleOnChange}
        autoComplete="off"
        disabled={disabled}
        onKeyDown={(e: any) => {
          if (e.key === "Enter" && onEnterTapped) {
            onEnterTapped(e);
          }
        }}
      />
      {fieldLabel && (
        <Typography
          className="fieldLabel"
          sx={{
            fontFamily: "Bebas",
            fontWeight: "400",
            letterSpacing: "0.1em",
            marginTop: "8px",
            fontSize: "20px",
            color: "#000",
          }}
        >
          {fieldLabel}
        </Typography>
      )}
    </>
  );
};
