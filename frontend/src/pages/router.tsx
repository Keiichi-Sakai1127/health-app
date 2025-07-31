import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./login";
import { paths } from "../config/paths";

const Router = (): React.ReactElement => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={paths.home.path} element={<Navigate replace to={paths.login.path} />} />
        <Route path={paths.login.path} element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
