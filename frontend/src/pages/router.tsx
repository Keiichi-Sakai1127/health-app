import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { paths } from "../config/paths";
import Login from "./login";
import MyPage from "./myPage";
import { BaseLayout } from "src/components/layouts/base/baseLayout";

const Router = (): React.ReactElement => {
  const RequireAuth = (props: { page: React.ReactElement }) => {
    return <BaseLayout>{props.page}</BaseLayout>;
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path={paths.home.path} element={<Navigate replace to={paths.login.path} />} />
        <Route path={paths.login.path} element={<Login />} />
        <Route path={paths.myPage.path} element={<RequireAuth page={<MyPage />} />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
