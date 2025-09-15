import React from 'react'
import Header from '@components/molecules/Header';
import { Box, useTheme } from '@mui/material';
import { useGetAdminsQuery } from '@store/services/api';
import { DataGrid } from '@mui/x-data-grid';
import Loader from '@components/atoms/loader/Loader';

const Admins = () => {

    const theme = useTheme();
    const { data, isLoading } = useGetAdminsQuery();

    const admins = data?.data.admins;
    if (!data || isLoading) return <Loader />

    const columns = [
        {
            field: "_id",
            headerName: "ID",
            flex: 1
        },
        {
            field: "name",
            headerName: "Name",
            flex: 0.5
        },
        {
            field: "email",
            headerName: "Email",
            flex: 1
        },
        {
            field: "phoneNumber",
            headerName: "Phone Number",
            flex: 0.5,
            renderCell: (params) => {
                if (!params.value) return "";
                return params.value.replace(/^(\d{3})(\d{3})(\d{4})/, "($1)$2-$3");
            }
        },
        {
            field: "country",
            headerName: "Country",
            flex: 0.4
        },
        {
            field: "occupation",
            headerName: "Occupation",
            flex: 1
        },
        {
            field: "role",
            headerName: "Role",
            flex: 0.5
        }
    ]


    return <>
        <Box m="0.5rem 1.5rem">
            <Header title="Admins" suptitle="Managing admins and List of admins" />
            <Box mt="40px" height="75vh"
                sx={{
                    "& .MuiDataGrid-root": { border: 'none' },
                    "& .MuiDataGrid-cell": { borderBottom: "none" },
                    "& .MuiDataGrid-columnHeaders": { backgroundColor: theme.palette.background.alt, color: theme.palette.secondary[100], borderBottom: "none" },
                    "& .MuiDataGrid-virtualScroller": { backgroundColor: theme.palette.primary.light },
                    "& .MuiDataGrid-footerContainer": { backgroundColor: theme.palette.background.alt, color: theme.palette.secondary[100], borderTop: "none" },
                    "& .MuiDataGrid-toolbarContainer .MuiButton-text": { color: `${theme.palette.secondary[200]} !important` }
                }}>
                <DataGrid loading={isLoading || !data} getRowId={(row) => row._id} rows={admins} columns={columns} />
            </Box>
        </Box>
    </>

}

export default Admins