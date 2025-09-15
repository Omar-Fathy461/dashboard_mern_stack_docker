import { CssBaseline, ThemeProvider } from "@mui/material";
import { createTheme } from '@mui/material/styles'
import { useMemo } from "react";
import { useSelector } from "react-redux";
import { themeSettings } from "./themeConfig.js";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "@pages/dashboard/Dashboard.jsx";
import Layout from "@pages/layout/Layout.jsx";
import Products from "@pages/products/Products.jsx";
import Customers from "@pages/customers/Customers.jsx";
import Transactions from "@pages/transactions/Transactions.jsx";
import Geography from "@pages/geography/Geography.jsx";
import Overview from "@pages/overview/Overview.jsx";
import Daily from "@pages/daily/Daily.jsx";
import Monthly from "@pages/monthly/Monthly.jsx";
import Breakdown from "@pages/breakdown/Breakdown.jsx";
import Admins from "@pages/admins/Admins.jsx";
import Performance from "@pages/performance/Performance.jsx";
import Login from "@pages/login/Login.jsx";
import Register from "@pages/register/Register.jsx";

import ProtectedRoute from "@components/molecules/ProtectedRoute.jsx";
import { Bounce, ToastContainer } from "react-toastify";

function App() {

  const mood = useSelector((state) => state.theme.mode)
  const theme = useMemo(() => createTheme(themeSettings(mood)), [mood]);

  return <div className="app">
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Routes>

          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />


          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Navigate to='/dashboard' replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/products" element={<Products />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/geography" element={<Geography />} />
              <Route path="/overview" element={<Overview />} />
              <Route path="/daily" element={<Daily />} />
              <Route path="/monthly" element={<Monthly />} />
              <Route path="/breakdown" element={<Breakdown />} />
              <Route path="/admin" element={<Admins />} />
              <Route path="/performance" element={<Performance />} />
            </Route>
          </Route>
        </Routes>
      </ThemeProvider>
    </BrowserRouter>
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      transition={Bounce}
    />
  </div>
}

export default App
