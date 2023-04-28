import TextField from '@mui/material/TextField';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import "../common.scss";

export default function BasicDatePicker(props: any) {
    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
                {...props}
                renderInput={(params) => <TextField
                    variant='standard'
                    {...params}
                    error={false} />}
            />
        </LocalizationProvider>
    );
}
