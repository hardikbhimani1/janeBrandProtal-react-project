import SvgIcon, { SvgIconProps } from "@mui/material/SvgIcon";

export default function None(props: SvgIconProps) {
  var uProps = { ...props };
  uProps.viewBox = "0 0 94 93";
  return (
    <SvgIcon {...uProps}>
      <path
        d="M92.5 46.5C92.5 71.3377 72.1441 91.5 47 91.5C21.8559 91.5 1.5 71.3377 1.5 46.5C1.5 21.6623 21.8559 1.5 47 1.5C72.1441 1.5 92.5 21.6623 92.5 46.5Z"
        stroke="#4A4A4A"
        stroke-width="3"
      />
      <line
        y1="-1.5"
        x2="91.9651"
        y2="-1.5"
        transform="matrix(0.707536 0.706677 -0.707536 0.706677 14.5 13.9844)"
        stroke="#4A4A4A"
        stroke-width="3"
      />
    </SvgIcon>
  );
}
