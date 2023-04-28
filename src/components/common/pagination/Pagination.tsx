import * as React from 'react';
import Pagination from '@mui/material/Pagination';

export default function PaginationControlled(props:any) {
  return (
    <Pagination {...props} variant="outlined" shape="rounded" />
  );
}
