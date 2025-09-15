import React from 'react'
import Header from '@components/molecules/Header'
import { Box, IconButton, useTheme, } from '@mui/material'
import { DataGrid, GridDeleteIcon } from '@mui/x-data-grid'
import { useGetCustomersQuery } from '@store/services/api'
import { GridColumnHeaderFilterIconButton } from '@mui/x-data-grid'
import { DeleteOutline, EditOffOutlined } from '@mui/icons-material'

const Customers = () => {

    const theme = useTheme();
    const { data, isLoading } = useGetCustomersQuery();
    const customers = data?.data.customers;

    // const handleDelete = () => {
    //     console.log("deleted")
    // }

    // const handleUpdate = () => {
    //     console.log("updated")
    // }

    const columns = [
        {
            field: "_id",
            headerName: "ID",
            flex: 0.5
        },
        {
            field: "name",
            headerName: "Name",
            flex: 0.5
        },
        {
            field: "email",
            headerName: "Email",
            flex: 0.5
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
            flex: 0.5
        },
        {
            field: "occupation",
            headerName: "Occupation",
            flex: 0.5
        },
        {
            field: "role",
            headerName: "Role",
            flex: 0.5
        }
        // ,
        // {
        //     field: "delete",
        //     headerName: "Delete",
        //     flex: 0.3,
        //     sortable: false,
        //     renderCell: (params) => (
        //         <IconButton
        //             color="error"
        //             onClick={() => handleDelete(params.row._id)}
        //         >
        //             <DeleteOutline color='black' />
        //         </IconButton>
        //     )
        // },
        // {
        //     field: "update",
        //     headerName: "Update",
        //     flex: 0.3,
        //     sortable: false,
        //     renderCell: (params) => (
        //         <IconButton
        //             color="error"
        //             onClick={() => handleUpdate(params.row._id)}
        //         >
        //             <EditOffOutlined />
        //         </IconButton>
        //     )
        // },
    ]

    return (
        <Box m="0.5rem 1.5rem">
            <Header title="Customers" suptitle="List of customers" />
            <Box mt="40px" height="75vh"
                sx={{
                    "& .MuiDataGrid-root": { border: 'none' },
                    "& .MuiDataGrid-cell": { borderBottom: "none" },
                    "& .MuiDataGrid-columnHeaders": { backgroundColor: theme.palette.background.alt, color: theme.palette.secondary[100], borderBottom: "none" },
                    "& .MuiDataGrid-virtualScroller": { backgroundColor: theme.palette.primary.light },
                    "& .MuiDataGrid-footerContainer": { backgroundColor: theme.palette.background.alt, color: theme.palette.secondary[100], borderTop: "none" },
                    "& .MuiDataGrid-toolbarContainer .MuiButton-text": { color: `${theme.palette.secondary[200]} !important` }
                }}>
                <DataGrid loading={isLoading || !data} getRowId={(row) => row._id} rows={customers} columns={columns} />
            </Box>
        </Box>
    )
}

export default Customers