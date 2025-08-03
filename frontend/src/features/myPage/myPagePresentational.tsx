import React from "react";
import "./myPage.css";
import { Button, Image, Stack } from "react-bootstrap";
import mainPhoto from "src/assets/images/meal/main_photo.png";
import morningButton from "src/assets/images/morning_button.png";
import lunchButton from "src/assets/images/lunch_button.png";
import dinnerButton from "src/assets/images/dinner_button.png";
import snackButton from "src/assets/images/snack_button.png";
import morningPhoto from "src/assets/images/meal/morning_photo1.png";

export type MyPageProps = {};

const AchievementRate = () => {
  return <Image src={mainPhoto} />;
};

const RecortChart = () => {
  return <div className="record-chart">chart</div>;
};

const InputButtons = () => {
  return (
    <Stack direction="horizontal" className="input-buttons">
      <Button variant="link">
        <Image src={morningButton} />
      </Button>
      <Button variant="link">
        <Image src={lunchButton} />
      </Button>
      <Button variant="link">
        <Image src={dinnerButton} />
      </Button>
      <Button variant="link">
        <Image src={snackButton} />
      </Button>
    </Stack>
  );
};

const MealHistory = () => {
  const xxx = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  return (
    <div className="meal-history">
      {xxx.map((x) => (
        <Image src={morningPhoto} className="meal-history-image" />
      ))}
    </div>
  );
};

const MyPagePresentational: React.FC<MyPageProps> = (props) => {
  return (
    <Stack gap={3}>
      <Stack direction="horizontal">
        <AchievementRate />
        <RecortChart />
      </Stack>
      <InputButtons />
      <MealHistory />
    </Stack>
  );
};

export default MyPagePresentational;
