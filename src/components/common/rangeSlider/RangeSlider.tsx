import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';
import MuiInput from '@mui/material/Input';
import VolumeUp from '@mui/icons-material/VolumeUp';
import Input from '@mui/material/Input';
import "./rangeSlider.scss"
import KeyboardArrowUpRoundedIcon from '@mui/icons-material/KeyboardArrowUpRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';

interface IProps {
  limit: number
}

export default function RangeSlider(props: IProps) {
  const [value, setValue] = React.useState<number>(30);

  const handleSliderChange = (event: Event, newValue: number | number[]) => {
    setValue(newValue as number);
  };

  const handleInputChange = (event: any) => {
    if (parseInt(event.target.value) <= props.limit
      && parseInt(event.target.value) > 0
    ) {
      setValue(parseInt(event.target.value));
    } else if (event.target.value == "") {
      setValue(parseInt(""))
    }
  };

  return (
    <Box className='rangeSlider'>
      <Slider
        max={props.limit}
        value={typeof value === 'number' ? value : 0}
        onChange={handleSliderChange}
        aria-labelledby="input-slider"
      />
      <Input
        className='rangeValue'
        value={value}
        size="small"
        onChange={handleInputChange}
        inputProps={{
          type: 'number',
          'aria-labelledby': 'input-slider',
        }}
      />
      <Box className='sliderControl'>
        <KeyboardArrowUpRoundedIcon onClick={() => {
          setValue(value + 1)
        }} />
        <KeyboardArrowDownRoundedIcon onClick={() => {
          setValue(value - 1)

        }} />
      </Box>
    </Box>
  );
}