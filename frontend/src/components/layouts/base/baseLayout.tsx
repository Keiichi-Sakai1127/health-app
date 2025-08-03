import React from "react";
import "./baseLayout.css";
import { Header } from "../header/header";
import { Container } from "react-bootstrap";

const BaseLayoutContext = React.createContext({});

type BaseLayoutProps = {
  children: React.ReactNode;
};

export const BaseLayout: React.FC<BaseLayoutProps> = ({ children }) => {
  return (
    <BaseLayoutContext.Provider value={{}}>
      <Header />
      <Container fluid className="base-layout">
        {children}
      </Container>
    </BaseLayoutContext.Provider>
  );
};
