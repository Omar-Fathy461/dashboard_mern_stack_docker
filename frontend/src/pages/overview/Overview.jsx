import React, { useState } from 'react'
import { Box, FormControl, MenuItem, InputLabel, Select, } from '@mui/material'
import Header from '@components/molecules/Header';
import OverviewChart from '@components/molecules/OverviewChart.jsx'

const Overview = () => {

    const [view, setView] = useState('units')

    return <Box m="0.5rem 1.5rem">
        <Header title="Overview" suptitle="Overview of general revenue and profit" />
        <Box height="75vh">
            <FormControl sx={{ mt: '1rem' }}>
                <InputLabel>View</InputLabel>
                <Select value={view} label="View" onChange={(e) => setView(e.target.value)}>
                    <MenuItem value="sales">Sales</MenuItem>
                    <MenuItem value="units">Units</MenuItem>
                </Select>
            </FormControl>
            <OverviewChart view={view} />
        </Box>
    </Box>
}

export default Overview