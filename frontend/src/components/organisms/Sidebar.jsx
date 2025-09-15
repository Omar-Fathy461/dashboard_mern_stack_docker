import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import FlexBetween from '@utils/FlexBetween';
import profileImg from '@assets/462090040_913136877372599_1348441425040064582_n.jpg';

const navItems = [
    {
        label: "Dashboard",
        icon: <HomeOutlined />
    },
    {
        label: "Client Facing",
        icon: null
    },
    {
        label: "Products",
        icon: <ShoppingCartOutlined />
    },
    {
        label: "Customers",
        icon: <Groups2Outlined />
    },
    {
        label: "Transactions",
        icon: <ReceiptLongOutlined />
    },
    {
        label: "Geography",
        icon: <PublicOutlined />
    },
    {
        label: "Sales",
        icon: null
    },
    {
        label: "Overview",
        icon: <PointOfSaleOutlined />
    },
    {
        label: "Daily",
        icon: <TodayOutlined />
    },
    {
        label: "Monthly",
        icon: <CalendarMonthOutlined />
    },
    {
        label: "Breakdown",
        icon: <PieChartOutlineOutlined />
    },
    {
        label: "Management",
        icon: null
    },
    {
        label: "Admin",
        icon: <AdminPanelSettingsOutlined />
    }
];

import {
    Box, Drawer, IconButton,
    Divider, List, ListItem,
    ListItemButton, ListItemIcon, ListItemText,
    Typography, useTheme
} from '@mui/material';


import {
    SettingsOutlined, ChevronLeft,
    ChevronRightOutlined, HomeOutlined,
    ShoppingCartOutlined, Groups2Outlined,
    ReceiptLongOutlined, PublicOutlined,
    PointOfSaleOutlined, TodayOutlined,
    CalendarMonthOutlined, AdminPanelSettingsOutlined,
    TrendingUpOutlined, PieChartOutlineOutlined
} from '@mui/icons-material'


const Sidebar = ({ isNonMobile, isSidebarOpen, setIsSidebarOpen, drawerWidth, user }) => {

    const { pathname } = useLocation();
    const navigate = useNavigate();
    const theme = useTheme();
    const [active, setActive] = useState("");
    useEffect(() => {
        setActive(pathname.substring(1))
    }, [pathname])
    return <Box component="nav">
        {
            isSidebarOpen && (<Drawer open={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} variant='persistent' anchor='left'
                sx={{
                    width: drawerWidth, "& .MuiDrawer-paper": {
                        color: theme.palette.secondary[200],
                        backgroundColor: theme.palette.background.alt,
                        boxSizing: "border-box",
                        borderWidth: isNonMobile ? 0 : "2px",
                        width: drawerWidth
                    }
                }
                }
            >
                <Box width="100%">
                    <Box m="2.5rem 2rem 2rem 3rem">
                        <FlexBetween color={theme.palette.secondary.main}>
                            <Box display='flex' alignItems='center' gap='.5rem'>
                                <Typography variant='h2' fontWeight="bold">
                                    A l p h a
                                </Typography>
                            </Box>
                            {!isNonMobile && (
                                <IconButton onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                                    <ChevronLeft />
                                </IconButton>
                            )}
                        </FlexBetween>
                    </Box>
                    <List>
                        {
                            navItems.map((el, i) => {
                                if (!el.icon) {
                                    return (
                                        <Typography key={i} sx={{ m: "1.25rem 0rem 0rem 3rem" }}>
                                            {el.label}
                                        </Typography>
                                    )
                                };

                                const lcLabel = el.label.toLowerCase();

                                return (
                                    <ListItem key={i} disablePadding>
                                        <ListItemButton onClick={() => {
                                            navigate(`/${lcLabel}`);
                                            setActive(lcLabel);
                                        }}
                                            sx={{
                                                backgroundColor: active === lcLabel ? theme.palette.secondary[300] : "transparent",
                                                color: active === lcLabel ? theme.palette.primary[600] : theme.palette.secondary[100],
                                            }}
                                        >
                                            <ListItemIcon sx={{
                                                ml: "2rem", color: active === lcLabel ?
                                                    theme.palette.primary[600] :
                                                    theme.palette.secondary[200]
                                            }}>
                                                {el.icon}
                                            </ListItemIcon>
                                            <ListItemText primary={el.label} />
                                            {active === lcLabel && (
                                                <ChevronRightOutlined sx={{ ml: "auto" }} />
                                            )}
                                        </ListItemButton>
                                    </ListItem>
                                )
                            })
                        }
                    </List>
                </Box>
                <Box position='absolute' bottom="1rem">
                    <Divider />
                    <FlexBetween textTransform="none" gap='1rem' m="0.5rem 1rem 0rem 3rem">
                        <Box component="img" alt="profile" src={profileImg} width="35px" height="35px" borderRadius="50%" sx={{ objectFit: 'cover' }} />
                        <Box textAlign="left" >
                            <Typography fontWeight="bold" fontSize="0.9rem" sx={{ color: theme.palette.secondary[100] }}>
                                {user.name}
                            </Typography>
                            <Typography fontSize="0.8rem" sx={{ color: theme.palette.secondary[200] }}>
                                {user.occupation}
                            </Typography>
                        </Box>
                        <SettingsOutlined sx={{ color: theme.palette.secondary[300], fontSize: '25px' }} />
                    </FlexBetween>
                </Box>
            </ Drawer>
            )
        }
    </Box>
}

export default Sidebar
