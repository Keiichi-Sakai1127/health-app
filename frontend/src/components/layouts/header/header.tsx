import "./header.css";
import { Navbar, Container, Nav, Image, Button, OverlayTrigger, Popover, ListGroup } from "react-bootstrap";
import logo from "src/assets/images/logo.png";
import memoIcon from "src/assets/icons/icon_memo.png";
import challengeIcon from "src/assets/icons/icon_challenge.png";
import infoIcon from "src/assets/icons/icon_info.png";
import menuIcon from "src/assets/icons/icon_menu.png";
import closeIcon from "src/assets/icons/icon_close.png";
import { paths } from "src/config/paths";
import { useState } from "react";

const HeaderButton = (props: { iconImage: string; menuText: string }) => {
  return (
    <Button style={{ backgroundColor: "transparent", border: "none" }} className="header-button">
      <Image src={props.iconImage} /> <span className="heaer-button-text">{props.menuText}</span>
    </Button>
  );
};

const HeaderMenu = (
  <Popover className="header-menu" style={{ borderRadius: 0 }}>
    <Popover.Body>
      <ListGroup variant="flush">
        <ListGroup.Item className="heaer-menu-item">自分の記録</ListGroup.Item>
        <ListGroup.Item className="heaer-menu-item">体重グラフ</ListGroup.Item>
        <ListGroup.Item className="heaer-menu-item">目標</ListGroup.Item>
        <ListGroup.Item className="heaer-menu-item">選択中のコース</ListGroup.Item>
        <ListGroup.Item className="heaer-menu-item">コラム一覧</ListGroup.Item>
        <ListGroup.Item className="heaer-menu-item">設定</ListGroup.Item>
      </ListGroup>
    </Popover.Body>
  </Popover>
);

const HeaderMenuButton = () => {
  const [showMenu, setShowMenu] = useState<boolean>(false);

  const icon = showMenu ? closeIcon : menuIcon;

  const onClick = () => {
    setShowMenu(!showMenu);
  };

  return (
    <OverlayTrigger trigger="click" placement="bottom-end" overlay={HeaderMenu}>
      <Button style={{ backgroundColor: "transparent", border: "none" }} onClick={onClick}>
        <Image src={icon} />
      </Button>
    </OverlayTrigger>
  );
};

export const Header: React.FC = () => {
  return (
    <Navbar expand="lg" className="header fixed-top">
      <Container fluid className="header-contents">
        <Navbar.Brand href={paths.myPage.path}>
          <Image src={logo} className="d-inline-block" />
        </Navbar.Brand>
        <Nav>
          <HeaderButton iconImage={memoIcon} menuText="自分の記録" />
          <HeaderButton iconImage={challengeIcon} menuText="チャレンジ" />
          <HeaderButton iconImage={infoIcon} menuText="お知らせ" />
          <HeaderMenuButton />
        </Nav>
      </Container>
    </Navbar>
  );
};
