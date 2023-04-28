import * as React from "react"
import Box from "@mui/material/Box"
import FormControl from "@mui/material/FormControl"
import "../common.scss"
import DropdownItem from "../../../core/models/DropdownItem"
import { Autocomplete, TextField } from "@mui/material"
import Typography from '@mui/material/Typography';

interface IProps {
  fieldTitle?: string
  defaultValue?: string
  dropDownItems?: DropdownItem[]
  onSearchText(val: any): void
  onSelectedItem(dropDownItem: DropdownItem): void
}

export default function CustomAutoComplete(props: IProps) {
  const {defaultValue = ''} = props
  const { dropDownItems = [], onSearchText, onSelectedItem } = props
  const [searchText, setSearchText] = React.useState(defaultValue)
  const [selectedItem, setSelectedItem] =
    React.useState<DropdownItem>(undefined)

  const handleOnChange = (e: any) => {
    setSearchText(e.target.value)
  }

  React.useEffect(() => {
    const txt = searchText && searchText.length > 0 ? searchText : ""
    if(defaultValue !== txt) {
      setSelectedItem(undefined)
      onSelectedItem(undefined)
    }
    onSearchText(txt)
  }, [searchText])

  const getSelectedDropDownItem = (val: string) => {
    let selectedItem: DropdownItem = undefined
    if (dropDownItems.length > 0) {
      console.log(val)
      selectedItem = dropDownItems.find((item) => item.name === val)
    }
    console.log(selectedItem)
    return selectedItem
  }

  console.log(JSON.stringify(dropDownItems))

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
          freeSolo
          id="free-solo-2-demo"
          disableClearable={true}
          options={dropDownItems.map((item) => item.name)}
          filterOptions={(x) => x}
          onChange={(event, newValue) => {
            const sSelectedItem = getSelectedDropDownItem(newValue)
            setSelectedItem(sSelectedItem)
            onSelectedItem(sSelectedItem)
          }}
          value={selectedItem ? selectedItem.name : undefined}
          defaultValue={searchText}
          inputValue={selectedItem ? selectedItem.name : undefined}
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
