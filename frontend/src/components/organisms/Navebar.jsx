import { useState } from 'react';
import { LightModeOutlined, DarkModeOutlined, Menu as MenuIcon, Search, SettingsOutlined, ArrowDropDownOutlined } from '@mui/icons-material';
import { useTheme, AppBar, Toolbar, IconButton, InputBase, Button, Box, Typography, Menu, MenuItem } from '@mui/material';
import FlexBetween from '@utils/FlexBetween';
import { useDispatch } from 'react-redux';
import { setMood } from '@store/slices/themeSlice.js';
import profileImg from '@assets/462090040_913136877372599_1348441425040064582_n.jpg';
import { logout } from '@store/slices/authSlice';

const Navebar = ({ isSidebarOpen, setIsSidebarOpen, user }) => {

    const theme = useTheme();
    const dispatch = useDispatch();

    const [anchorEl, setAnchorEl] = useState(null);
    const isOpen = Boolean(anchorEl)
    const handleClick = (e) => setAnchorEl(e.currentTarget);
    const handleClose = () => setAnchorEl(null);

    return (
        <AppBar sx={{ position: 'static', background: "none", boxShadow: "none" }}>
            <Toolbar sx={{ justifyContent: "space-between" }}>
                <FlexBetween>
                    <IconButton onClick={() => setIsSidebarOpen(!isSidebarOpen)}  >
                        <MenuIcon />
                    </IconButton>
                    <FlexBetween backgroundColor={theme.palette.background.alt} borderRadius="9px" gap="3rem" p="0.1rem 1.5rem">
                        <InputBase placeholder='Seaarch...' />
                        <IconButton>
                            <Search />
                        </IconButton>
                    </FlexBetween>
                </FlexBetween>


                <FlexBetween gap='1.5rem'>
                    <IconButton onClick={() => dispatch(setMood())}>
                        {theme.palette.mode === 'dark' ? (
                            <DarkModeOutlined sx={{ fontSize: "25px" }} />
                        ) : (
                            <LightModeOutlined sx={{ fontSize: "25px" }} />
                        )}
                    </IconButton>
                    <IconButton>
                        <SettingsOutlined sx={{ fontSize: "25px" }} />
                    </IconButton>
                    <FlexBetween>
                        <Button onClick={handleClick} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', textTransform: 'none', gap: '1rem' }}>
                            <Box component="img" alt="profile" src={profileImg} width="35px" height="35px" borderRadius="50%" sx={{ objectFit: 'cover' }} />
                            <Box textAlign="left" >
                                <Typography fontWeight="bold" fontSize="0.8rem" sx={{ color: theme.palette.secondary[100] }}>
                                    {user.name}
                                </Typography>
                                <Typography fontSize="0.75rem" sx={{ color: theme.palette.secondary[200] }}>
                                    {user.occupation}
                                </Typography>
                            </Box>
                            <ArrowDropDownOutlined sx={{ color: theme.palette.secondary[300], fontSize: '25px' }} />
                        </Button>
                        <Menu anchorEl={anchorEl} open={isOpen} onClose={handleClose} anchorOrigin={{ vertical: 'bottom', horizontal: "center" }}>
                            <MenuItem onClick={handleClose}>
                                <Button onClick={() => dispatch(logout())} color='white'>
                                    Log Out
                                </Button>
                            </MenuItem>
                        </Menu>
                    </FlexBetween>
                </FlexBetween>
            </Toolbar>
        </AppBar>
    )
}

export default Navebar