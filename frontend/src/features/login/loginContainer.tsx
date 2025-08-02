import { useNavigate } from "react-router-dom";
import { paths } from "src/config/paths";
import LoginPresentational, { LoginProps } from "./loginPresentational";

export const LoginContainer: React.FC = () => {
  const navigate = useNavigate();

  /**
   * ログインボタン押下
   */
  const handleClickLoginButton = () => {
    navigate(paths.myPage.path);
  };

  const props: LoginProps = {
    onClickLoginButton: handleClickLoginButton,
  };

  return <LoginPresentational {...props} />;
};
