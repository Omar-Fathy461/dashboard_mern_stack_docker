import React, { useState } from 'react'
import Header from '@components/molecules/Header';
import { useGetTransactionsQuery } from '@store/services/api';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { Box, Toolbar, useTheme } from '@mui/material';
import CustomToolbar from '@components/molecules/CustomToolbar';

const Transactions = () => {

    const theme = useTheme();

    // send values to backend
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [sort, setSort] = useState({});
    const [search, setSearch] = useState("");


    const { data, isLoading } = useGetTransactionsQuery({ page, pageSize, sort: JSON.stringify(sort), search });
    const TransactionsObj = data?.data;
    console.log(TransactionsObj);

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
        <Header title="Transactions" suptitle="List of transactions" />
        <Box height="80vh"
            sx={{
                "& .MuiDataGrid-root": { border: 'none' },
                "& .MuiDataGrid-cell": { borderBottom: "none" },
                "& .MuiDataGrid-columnHeaders": { backgroundColor: theme.palette.background.alt, color: theme.palette.secondary[100], borderBottom: "none" },
                "& .MuiDataGrid-virtualScroller": { backgroundColor: theme.palette.primary.light },
                "& .MuiDataGrid-footerContainer": { backgroundColor: theme.palette.background.alt, color: theme.palette.secondary[100], borderTop: "none" },
                "& .MuiDataGrid-toolbarContainer .MuiButton-text": { color: `${theme.palette.secondary[200]} !important` }
            }}
        >
            <DataGrid
                loading={isLoading || !data}
                getRowId={(row) => row._id}
                rows={(data && TransactionsObj.transactions) || []}
                columns={columns}
                rowCount={(data && TransactionsObj.totalTransactions) || 0}
                pagination
                page={page}
                pageSize={pageSize}
                rowsPerPageOptions={[20, 50, 100]}
                paginationMode="server"
                sortingMode="server"
                onPageChange={(newPage) => setPage(newPage)}
                onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
                onSortModelChange={(newSortModel) => setSort(newSortModel[0] || {})}
                showToolbar
            />
        </Box>
    </Box>
}

export default Transactions