import MyPagePresentational, { MyPageProps } from "./myPagePresentational";

export const MyPageContainer: React.FC = () => {
  const props: MyPageProps = {};

  return <MyPagePresentational {...props} />;
};
