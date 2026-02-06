import {
  Appointments,
  AppointmentsEdit,
  Branch,
  BranchEmployees,
  BranchServices,
  Company,
  CompanyAppointments,
  CompanyBranches,
  CompanyBranchesCreate,
  CompanyClientProfile,
  CompanyContacts,
  CompanyCustomerBase,
  CompanyDesign,
  CompanyEmployees,
  CompanyEmployeesCreate,
  CompanyGallery,
  CompanySchedules,
  CompanyServices,
  CompanyServicesPage,
  Employee,
  Home,
  Login,
  NotFound,
  Notifications,
  Profile,
  ProfileEdit,
  SignUp,
} from './pages';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CompanyLayout, Layout } from './components';
import React from 'react';
import { useAppSelector } from './hooks/useAppSelector';

const Routing: React.FC = () => {
  const { role } = useAppSelector((store) => store.client);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/company/:slug">
            <Route index element={<Company />} />
            <Route path="branches">
              <Route index element={<Branch />} />
              <Route path=":branchId/employees">
                <Route index element={<BranchEmployees />} />
                <Route path=":employeeId" element={<Employee />} />
              </Route>
              <Route path=":branchId/services" element={<BranchServices />} />
            </Route>
            <Route path="contacts" element={<CompanyContacts />} />
            <Route path="services" element={<CompanyServices />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/sign-up" element={<SignUp />} />

          {!!role && (
            <Route path="/i">
              <Route path="profile">
                <Route index element={<Profile />} />
                <Route path="edit" element={<ProfileEdit />} />
              </Route>
              <Route path="appointments">
                <Route index element={<Appointments />} />
                <Route path=":appointmentId" element={<AppointmentsEdit />} />
              </Route>
            </Route>
          )}

          {role === 'company' && (
            <Route path="/c" element={<CompanyLayout />}>
              <Route path="branches">
                <Route index element={<CompanyBranches />} />
                <Route path="create" element={<CompanyBranchesCreate />} />
              </Route>
              <Route path="employees">
                <Route index element={<CompanyEmployees />} />
                <Route path="create/:branchId" element={<CompanyEmployeesCreate />} />
              </Route>
              <Route path="services" element={<CompanyServicesPage />} />
              <Route path="schedules" element={<CompanySchedules />} />
              <Route path="client" element={<CompanyClientProfile />} />
              <Route path="appointments" element={<CompanyAppointments />} />
              <Route path="base" element={<CompanyCustomerBase />} />
              <Route path="gallery" element={<CompanyGallery />} />
              <Route path="design" element={<CompanyDesign />} />
              <Route path="notifications" element={<Notifications />} />
            </Route>
          )}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Routing;
