import React from 'react'
import Header from '@components/molecules/Header'
import { Box, useTheme, Button, Typography, useMediaQuery } from '@mui/material'
import { DownloadOutlined, Email, PointOfSale, PersonAdd, Traffic } from '@mui/icons-material'
import { DataGrid } from '@mui/x-data-grid';
import BreakdownChart from '@components/molecules/BreakdownChart';
import OverviewChart from '@components/molecules/OverviewChart';
import { useGetDashboardQuery } from '@store/services/api';
import FlexBetween from '@utils/FlexBetween';
import StateBox from '@components/atoms/StateBox';

const Dashboard = () => {

    const theme = useTheme();
    const { data, isLoading } = useGetDashboardQuery();
    const mainData = data?.data;
    const isNonMediumScreens = useMediaQuery("(min-width: 1200px)");

    const columns = [
        {
            field: "_id",
            headerName: "ID",
            flex: 1
        },
        {
            field: "userId",
            headerName: "User ID",
            flex: 1
        },
        {
            field: "createdAt",
            headerName: "CreatedAt",
            flex: 1
        },
        {
            field: "products",
            headerName: "# of Products",
            flex: 0.5,
            sortable: false,
            renderCell: (params) => params.value.length
        },
        {
            field: "cost",
            headerName: "Cost",
            flex: 1,
            renderCell: (params) => `$${Number(params.value).toFixed(2)}`
        }
    ]

    return <Box m="0.5rem 1.5rem">
        <FlexBetween>
            <Header title="Dashboard" suptitle="Welcome to your dashboard" />
            <Box>
                <Button
                    sx={{
                        backgroundColor: theme.palette.secondary.light,
                        color: theme.palette.background.alt,
                        fontSize: "14px",
                        fontWeight: "bold",
                        padding: "10px 20px",
                    }}>
                    <DownloadOutlined sx={{ mr: '10px' }} />
                    Download Reports
                </Button>
            </Box>
        </FlexBetween>
        <Box mt="20px" display="grid" gridTemplateColumns="repeat(12, 1fr)" gridAutoRows="160px" gap="20px"
            sx={{
                "& > div": { gridColumn: isNonMediumScreens ? undefined : "span 12" }
            }}
        >
            <StateBox
                title="Total Customers"
                value={data && mainData.totalCustomers}
                increase="+14%"
                description="Since last month"
                icon={
                    <Email
                        sx={{ color: theme.palette.secondary[300], fontSize: "26px" }}
                    />
                }
            />
            <StateBox
                title="Sales Today"
                value={data && mainData?.todayStates?.totalSales}
                increase="+21%"
                description="Since last month"
                icon={
                    <PointOfSale
                        sx={{ color: theme.palette.secondary[300], fontSize: "26px" }}
                    />
                }
            />
            <Box
                gridColumn="span 8"
                gridRow="span 2"
                backgroundColor={theme.palette.background.alt}
                p="1rem"
                borderRadius="0.55rem"
            >
                <OverviewChart view="sales" isDashboard={true} />
            </Box>
            <StateBox
                title="Monthly Sales"
                value={data && mainData.thisMonthlyStates.totalSales}
                increase="+5%"
                description="Since last month"
                icon={
                    <PersonAdd
                        sx={{ color: theme.palette.secondary[300], fontSize: "26px" }}
                    />
                }
            />
            <StateBox
                title="Yearly Sales"
                value={data && mainData.yearlySalesTotal}
                increase="+43%"
                description="Since last month"
                icon={
                    <Traffic
                        sx={{ color: theme.palette.secondary[300], fontSize: "26px" }}
                    />
                }
            />
            <Box
                gridColumn="span 8"
                gridRow="span 3"
                sx={{
                    "& .MuiDataGrid-root": {
                        border: "none",
                        borderRadius: "0rem",
                    },
                    "& .MuiDataGrid-cell": {
                        borderBottom: "none",
                    },
                    "& .MuiDataGrid-columnHeaders": {
                        backgroundColor: theme.palette.background.alt,
                        color: theme.palette.secondary[100],
                        borderBottom: "none",
                    },
                    "& .MuiDataGrid-virtualScroller": {
                        backgroundColor: theme.palette.background.alt,
                    },
                    "& .MuiDataGrid-footerContainer": {
                        backgroundColor: theme.palette.background.alt,
                        color: theme.palette.secondary[100],
                        borderTop: "none",
                    },
                    "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
                        color: `${theme.palette.secondary[200]} !important`,
                    },
                }}
            >
                <DataGrid
                    loading={isLoading || !data}
                    getRowId={(row) => row._id}
                    rows={(data && mainData?.transactions) || []}
                    columns={columns}
                />
            </Box>
            <Box
                gridColumn="span 4"
                gridRow="span 3"
                backgroundColor={theme.palette.background.alt}
                p="1.5rem"
                borderRadius="0.55rem"
            >
                <Typography variant="h6" sx={{ color: theme.palette.secondary[100] }}>
                    Sales By Category
                </Typography>
                <BreakdownChart isDashboard={true} />
                <Typography
                    p="0 0.6rem"
                    fontSize="0.8rem"
                    sx={{ color: theme.palette.secondary[200] }}
                >
                    Breakdown of real states and information via category for revenue
                    made for this year and total sales.
                </Typography>
            </Box>
        </Box>
    </Box>
}

export default Dashboard
