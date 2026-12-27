import React from "react";
import { Routes as RouterRoutes, Route, Navigate } from "react-router-dom";
import Authed from "../Authed";
import CreateEventTemplateForm from "../events/CreateEventTemplateForm";
import ShowEventTemplates from "../events/ShowEventTemplates";
import SignInForm from "../account/SignInForm";
import SignupForm from "../account/SignUpForm";
import ForgotPasswordForm from "../account/ForgotPasswordForm";
import ResetPasswordForm from "../account/ResetPasswordForm";
import Home from "../common/Home";
import AdminHome from "../common/AdminHome";
import PrivateRoute from "./PrivateRoute";
import AdminRoute from "./AdminRoute";
import QualifyUserForm from "../users/QualifyUserForm";
import ScheduleEventTemplateForm from "../events/ScheduleEventTemplateForm";
import StyleGuide from "../styleguide/StyleGuide";

function Routes() {
  return (
    <RouterRoutes>
      <Route path="/users/qualify" element={<AdminRoute><QualifyUserForm /></AdminRoute>} />
      <Route path="/event-templates/create" element={<AdminRoute><CreateEventTemplateForm /></AdminRoute>} />
      <Route path="/event-templates/schedule" element={<AdminRoute><ScheduleEventTemplateForm /></AdminRoute>} />
      <Route path="/event-templates/view" element={<AdminRoute><ShowEventTemplates /></AdminRoute>} />
      <Route path="/authed" element={<PrivateRoute><Authed /></PrivateRoute>} />
      <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
      <Route path="/home/admin" element={<AdminRoute><AdminHome /></AdminRoute>} />
      <Route path="/signin" element={<SignInForm />} />
      <Route path="/signup" element={<SignupForm />} />
      <Route path="/forgot-password" element={<ForgotPasswordForm />} />
      <Route path="/reset-password" element={<ResetPasswordForm />} />
      {/* Design-token reference; dev only, never in production builds */}
      {import.meta.env.DEV && <Route path="/styleguide" element={<StyleGuide />} />}
      <Route path="*" element={<Navigate to="/home" replace />} />
    </RouterRoutes>
  );
}

export default Routes;
