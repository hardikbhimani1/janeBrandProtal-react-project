import { Typography } from "@mui/material"

interface IProps {
    variant: string //h2,h3
    label: string
}
function TabPanelHeading(props: IProps) {
    return (
        <>
            {props.variant == "h2" && <Typography variant="h2">{props.label}</Typography>}
            {props.variant == "h3" && <Typography variant="h3">{props.label}</Typography>}

        </>

    )
}
export default TabPanelHeading