import { useState } from "react";
import { Outlet } from "react-router-dom"
import { Box, useMediaQuery } from "@mui/material";
import { useSelector } from "react-redux";
import { useGetUserQuery } from "@store/services/api";
import Navebar from "../../components/organisms/Navebar";
import Sidebar from "@components/organisms/Sidebar";
import Loader from "@components/atoms/loader/Loader";

const Layout = () => {

    const isNonMobile = useMediaQuery("(min-width: 600px)");
    const [isSidebarOpen, setIsSidebarOpen] = useState(true)

    const userId = useSelector((state) => state.theme.userId);

    const { data } = useGetUserQuery(userId);
    if (!data) return ""


    return <Box display={isNonMobile ? "flex" : "block"} width="100%" height="100%">
        <Sidebar user={data.data.user || {}} isNonMobile={isNonMobile} isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} drawerWidth="250px" />
        <Box flex="1">
            <Navebar user={data.data.user || {}} isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
            <Outlet />
        </Box>
    </Box>
}

export default Layout