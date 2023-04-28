import { Box, Switch } from "@mui/material"
import { useEffect, useState } from "react"
import "./customSwitch.scss"
import Deal, { IDealRequest } from "../../../core/models/Deal"
import Badge from "../../../core/models/Badge"
import Brand from "../../../core/models/Brand"
import Loader, { VarientSizes } from "../loader/Loader"

type CustomSwitchProps = {
  objFor?: Deal | Badge | Brand
  dealType?: IDealRequest
  onSwitchChange?(obj: Deal | Badge | Brand | IDealRequest, checked: boolean): void
}

function CustomSwitch(props: CustomSwitchProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { objFor = null, dealType = null } = props
  let isChecked = (objFor) ? objFor.isActive : false
  let pObjFor: Deal | Badge | Brand | IDealRequest | undefined = (objFor) ? objFor : undefined
  if (dealType) {
    isChecked = (dealType) ? dealType.is_active : false
    pObjFor = (dealType) ? dealType : undefined
  }

  useEffect(() => {
    // if (props.objFor && props.objFor.isLoaderActive !== undefined) {
    setIsLoading(props?.objFor?.isLoaderActive)
    // }
  }, [props?.objFor?.isLoaderActive])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (props.onSwitchChange != null) {
      props.onSwitchChange(pObjFor, event.target.checked)
    }
  }
  return (
    <Box>
      {isLoading ?
        <Box marginLeft={"19px"}><Loader pshow={isLoading} varient={VarientSizes.SMALL} /></Box> :
        <Switch
          className="customSwitch"
          checked={isChecked}
          onChange={handleChange}
        />
      }
    </Box>

  )
}
export default CustomSwitch
