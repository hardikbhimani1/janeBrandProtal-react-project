import * as React from "react";
import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import "../common.scss";
import DropdownItem from "../../../core/models/DropdownItem";
import { Typography } from "@mui/material";

interface IProps {
    fieldLabel?: string
    dropDownItems?: DropdownItem[]
    placeholder?:string
    value?: string|number|undefined
    onChangEvent(e: any): void
}

export default function CustomDropDown(props: IProps) {
    const { fieldLabel = null, dropDownItems = [], value = null, placeholder = null, onChangEvent } = props
    let sValue = value
    if(!value) {
        sValue = ""
    }
    return (
        <Box className="customDropDown" sx={{ width: "100%", 
            '& .MuiSelect-select': {
                fontSize:"20px", 
                fontFamily:'Barlow',
                fontStyle: "normal",
                letterSpacing: "0.1em",
                fontWeight: "400",
            } 
         
         }}>
            <FormControl fullWidth>
                <Select
                    variant="standard"
                    value={value}
                    onChange={(e: any) => {onChangEvent(e)}}
                >
                    {
                        placeholder && (
                            <MenuItem disabled value={sValue}>
                                <em>{placeholder}</em>
                            </MenuItem>
                        )
                    }
                    {dropDownItems.map((item: DropdownItem, index: number) => {
                        return (
                            <MenuItem value={item.id}>{item.name}</MenuItem>
                        )
                    })}
                </Select>
            </FormControl>
            {fieldLabel && <Typography className="fieldLabel"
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
            </Typography>}
        </Box>
    );
}
