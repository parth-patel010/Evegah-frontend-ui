import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Redirect from "./pages/Redirect";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Invoice from "./pages/Invoice";

/* ADMIN */
import AdminDashboard from "./pages/admin/dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminBatterySwaps from "./pages/admin/BatterySwaps";
import RidersTable from "./pages/admin/RidersTable";
import RentalsTable from "./pages/admin/RentalsTable";
import ReturnsTable from "./pages/admin/ReturnsTable";
import VehicleList from "./pages/admin/VehicleList";
import VehicleDetails from "./pages/admin/VehicleDetails";
import BatteryInventory from "./pages/admin/BatteryInventory";
import BatteryInward from "./pages/admin/BatteryInward";
import SwapHistory from "./pages/admin/SwapHistory";
import CO2Saving from "./pages/admin/CO2Saving";
import UsersRoles from "./pages/admin/UsersRoles";
import UserDetails from "./pages/admin/UserDetails";
import RidersList from "./pages/admin/RidersList";
import RiderProfile from "./pages/admin/RiderProfile";
import WhiteLabel from "./pages/admin/WhiteLabel";
import RentalsList from "./pages/admin/RentalsList";
import ReportsList from "./pages/admin/ReportsList";
import Analytics from "./pages/Analytics";
import ZoneManagement from "./pages/ZoneManagement";

/* EMPLOYEE */
import EmployeeDashboard from "./pages/employee/Dashboard";
import RiderForm from "./pages/employee/RiderForm";
import RetainRider from "./pages/employee/RetainRider";
import ReturnVehicle from "./pages/employee/ReturnVehicle";
import BatterySwaps from "./pages/employee/battery-swaps/BatterySwaps";

/* PROTECTED ROUTES */
import ProtectedRouteAdmin from "./components/ProtectedRouteAdmin";
import ProtectedRouteEmployee from "./components/ProtectedRouteEmployee";

export default function App() {
  return (
    <>
      <div className="relative z-10 min-h-screen">
        <BrowserRouter>
          <Routes>
            {/* ---------- PUBLIC ---------- */}
            <Route path="/" element={<Login />} />
            <Route path="/zones" element={<ZoneManagement />} />
            <Route path="/redirect" element={<Redirect />} />
            <Route path="/invoice/:receiptId" element={<Invoice />} />
            <Route path="/invoice/*" element={<Invoice />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />

            {/* ---------- ADMIN ---------- */}
            <Route
              path="/admin"
              element={
                <ProtectedRouteAdmin>
                  <Navigate to="/admin/dashboard" replace />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRouteAdmin>
                  <AdminDashboard />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/users"
              element={
                <ProtectedRouteAdmin>
                  <AdminUsers />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/registrations"
              element={
                <ProtectedRouteAdmin>
                  <RidersTable />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/riders"
              element={
                <ProtectedRouteAdmin>
                  <RidersList />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/riders/:riderId"
              element={
                <ProtectedRouteAdmin>
                  <RiderProfile />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/riders-legacy"
              element={
                <ProtectedRouteAdmin>
                  <RidersTable />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/rentals"
              element={
                <ProtectedRouteAdmin>
                  <RentalsList />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/vehicles"
              element={
                <ProtectedRouteAdmin>
                  <VehicleList />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/vehicles/:id"
              element={
                <ProtectedRouteAdmin>
                  <VehicleDetails />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/rentals-legacy"
              element={
                <ProtectedRouteAdmin>
                  <RentalsTable />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/returns"
              element={
                <ProtectedRouteAdmin>
                  <ReturnsTable />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/battery-swaps"
              element={
                <ProtectedRouteAdmin>
                  <SwapHistory />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/battery-swaps-legacy"
              element={
                <ProtectedRouteAdmin>
                  <AdminBatterySwaps />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/battery/inventory"
              element={
                <ProtectedRouteAdmin>
                  <BatteryInventory />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/battery/inward"
              element={
                <ProtectedRouteAdmin>
                  <BatteryInward />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/battery/inward/:id"
              element={
                <ProtectedRouteAdmin>
                  <BatteryInward />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/battery/list"
              element={
                <ProtectedRouteAdmin>
                  <BatteryInventory />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/reports"
              element={
                <ProtectedRouteAdmin>
                  <ReportsList />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/analytics"
              element={
                <ProtectedRouteAdmin>
                  <Analytics />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/zones"
              element={
                <ProtectedRouteAdmin>
                  <ZoneManagement />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/co2-saving"
              element={
                <ProtectedRouteAdmin>
                  <CO2Saving />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/white-label"
              element={
                <ProtectedRouteAdmin>
                  <WhiteLabel />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/roles"
              element={
                <ProtectedRouteAdmin>
                  <UsersRoles />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/roles/:userId"
              element={
                <ProtectedRouteAdmin>
                  <UserDetails />
                </ProtectedRouteAdmin>
              }
            />

            <Route
              path="/admin/roles/:userId/permissions"
              element={
                <ProtectedRouteAdmin>
                  <UserDetails />
                </ProtectedRouteAdmin>
              }
            />

            {/* ---------- EMPLOYEE ---------- */}
            <Route
              path="/employee"
              element={
                <ProtectedRouteEmployee>
                  <Navigate to="/employee/dashboard" replace />
                </ProtectedRouteEmployee>
              }
            />

            <Route
              path="/employee/dashboard"
              element={
                <ProtectedRouteEmployee>
                  <EmployeeDashboard />
                </ProtectedRouteEmployee>
              }
            />

            <Route
              path="/employee/new-rider/*"
              element={
                <ProtectedRouteEmployee>
                  <RiderForm />
                </ProtectedRouteEmployee>
              }
            />

            <Route
              path="/employee/new-rider/draft/:draftId/*"
              element={
                <ProtectedRouteEmployee>
                  <RiderForm />
                </ProtectedRouteEmployee>
              }
            />

            <Route
              path="/employee/battery-swap"
              element={
                <ProtectedRouteEmployee>
                  <BatterySwaps />
                </ProtectedRouteEmployee>
              }
            />

            <Route
              path="/employee/retain-rider"
              element={
                <ProtectedRouteEmployee>
                  <RetainRider />
                </ProtectedRouteEmployee>
              }
            />

            <Route
              path="/employee/return-vehicle"
              element={
                <ProtectedRouteEmployee>
                  <ReturnVehicle />
                </ProtectedRouteEmployee>
              }
            />

            {/* ---------- FALLBACK ---------- */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}
