import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import toastMsg from '@utils/toastMsg';

export const api = createApi({
    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_BASE_URL,
        prepareHeaders: (headers) => {
            const token = localStorage.getItem("token");
            if(token){
                headers.set("Authorization", `Bearer ${token}`)
            }
            return headers
        }
    }),
    reducerPath: 'adminApi',
    tagTypes: ['User', 'Products', 'Customers', 'Transactions', 'Geography', 'Sales', 'Admins', 'Performance', 'Dashboard'],
    endpoints: (builder) => ({
        registerUser: builder.mutation({
            query: (userData) => ({
                url: "auth/register",
                method: "POST",
                body: userData
            }),
            transformResponse: (response) => {
                if(response.status === "success"){
                    localStorage.setItem("token", response.data.token);
                    return response.data.user
                }else{
                    toastMsg(response.data.message, "error")
                }
            }
        }),
        loginUser: builder.mutation({
            query: (credentials) => ({
                url: "auth/login",
                method: "POST",
                body: credentials
            }),
            transformResponse: (response) => {
                if(response.status === "success"){
                    localStorage.setItem("token", response.data.token);
                    console.log(response.data.user)
                    return response.data.user;
                }else{
                    toastMsg(response.data.message, "error")
                }
            }
        }),
        verifyUser: builder.query({
            query: () => `auth/verify`,
            transformResponse: (response) => {
                if (response.status === "success") {
                return response.data.user;
            }
            return null;
            }
        }),
        getUser: builder.query({
            query: (id) => `general/users/${id}`,
            providesTags: ['User']
        }),
        getProducts: builder.query({
            query: () => `client/products`,
            providesTags: ['Products']
        }),
        getCustomers: builder.query({
            query: () => `client/customers`,
            providesTags: ['Customers']
        }),
        getTransactions: builder.query({
            query: ({page, pageSize, sort, search}) => ({
                url: `client/transactions`,
                method: "GET",
                params: { page, pageSize, sort, search }
            }),
            providesTags: ['Transactions']
        }),
        getGeography: builder.query({
            query: () => `client/geography`,
            providesTags: ['Geography']
        }),
        getSales: builder.query({
            query: () => `/sales`,
            providesTags: ['Sales']
        }),
        getAdmins: builder.query({
            query: () => `management/admin`,
            providesTags: ['Admins']
        }),
        getUserPerformance: builder.query({
            query: (id) => `management/performance/${id}`,
            providesTags: ['Performance']
        }),
        getDashboard: builder.query({
            query: () => `general/dashboard`,
            providesTags: ['Dashboard']
        })
    })
});

export const {
    useRegisterUserMutation,
    useLoginUserMutation,
    useVerifyUserQuery,
    useGetUserQuery, 
    useGetProductsQuery, 
    useGetCustomersQuery, 
    useGetTransactionsQuery, 
    useGetGeographyQuery, 
    useGetSalesQuery,
    useGetAdminsQuery,
    useGetUserPerformanceQuery,
    useGetDashboardQuery
} = api;
