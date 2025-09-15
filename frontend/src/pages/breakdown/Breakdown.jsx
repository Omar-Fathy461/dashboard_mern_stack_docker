import React from 'react';
import Header from '@components/molecules/Header';
import { Box } from '@mui/material';
import BreakdownChart from '@components/molecules/BreakdownChart';

const Breakdown = () => {

    return <Box m="0.5rem 1.5rem">
        <Header title="Breakdown" suptitle="Breakdown of sales by category" />
        <Box height="75vh" mt="40px">
            <BreakdownChart />
        </Box>
    </Box>
}

export default Breakdown