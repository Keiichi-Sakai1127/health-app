import { useNavigate } from "react-router-dom";
import LoginPresentational, { LoginPresentationalProps } from "./login-presentational";
// import { paths } from "@/config/paths";
import { paths } from "../config/paths";

export const LoginContainer: React.FC = () => {
  const navigate = useNavigate();

  /**
   * ログインボタン押下
   */
  const handleClickLoginButton = () => {
    navigate(paths.myPage.path);
  };

  const props: LoginPresentationalProps = {
    onClickLoginButton: handleClickLoginButton,
  };

  return <LoginPresentational {...props} />;
};
