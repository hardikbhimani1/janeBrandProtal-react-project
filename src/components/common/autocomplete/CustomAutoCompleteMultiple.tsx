import { useState, useEffect } from "react"
import Box from "@mui/material/Box"
import FormControl from "@mui/material/FormControl"
import "../common.scss"
import DropdownItem from "../../../core/models/DropdownItem"
import { Autocomplete, TextField } from "@mui/material"
import Typography from "@mui/material/Typography"

interface IProps {
  fieldTitle?: string
  selectedValues?: DropdownItem[]
  dropDownItems?: DropdownItem[]
  onSearchText(val: any): void
  onSelectedItems(dropDownItems: DropdownItem[]): void
}

export default function CustomAutoCompleteMultiple(props: IProps) {
  const { selectedValues = [] } = props
  const { dropDownItems = [], onSearchText, onSelectedItems } = props
  const [searchText, setSearchText] = useState("")

  const selectedOptions = selectedValues.map((item) => item.name)

  useEffect(() => {
    const txt = searchText && searchText.length > 0 ? searchText : ""
    onSearchText(txt)
  }, [searchText])

  const handleOnChange = (e: any) => {
    setSearchText(e.target.value)
  }

  const getSelectedDropDownItems = (items: string[]) => {
    let pSelectedItems: DropdownItem[] = []
    if (items.length > 0) {
      items.forEach((val) => {
        let selectedItem: DropdownItem = undefined
        if (dropDownItems.length > 0) {
          selectedItem = dropDownItems.find((item) => item.name === val)
          if (!pSelectedItems.includes(selectedItem)) {
            pSelectedItems.push(selectedItem)
          }
        }
      })
    }
    return pSelectedItems
  }

  return (
    <Box
      className="customDropDown"
      sx={{
        width: "100%",
        "& .MuiSelect-select": {
          fontSize: "20px",
          fontFamily: "Barlow",
          fontStyle: "normal",
          letterSpacing: "0.1em",
          fontWeight: "400",
        },
      }}
    >
      <FormControl fullWidth>
        <Autocomplete
          multiple
          id="tags-standard"
          options={dropDownItems.map((item) => item.name)}
          defaultValue={[...selectedOptions]}
          filterOptions={(x) => x}
          onChange={(event, sValues) => {
            const sSelectedItems = getSelectedDropDownItems(sValues)
            onSelectedItems(sSelectedItems)
          }}
          renderInput={(params) => (
            <>
              <TextField
                {...params}
                variant="standard"
                className="inputField"
                sx={{ width: "100%", fontSize: "20px", marginLeft: "0px" }}
                placeholder={"Search here"}
                value={searchText}
                helperText={""}
                type="search"
                onChange={handleOnChange}
                InputProps={{
                  ...params.InputProps,
                }}
              />
              {props.fieldTitle && (
                <Typography
                  sx={{
                    fontFamily: "Bebas",
                    fontWeight: "400",
                    letterSpacing: "0.1em",
                    marginTop: "8px",
                    fontSize: "24px",
                    color: "#000",
                  }}
                >
                  {props.fieldTitle}
                </Typography>
              )}
            </>
          )}
        />
      </FormControl>
    </Box>
  )
}
