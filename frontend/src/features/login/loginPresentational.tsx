import React from "react";
import "./login.css";
import { Button, Form } from "react-bootstrap";
import logo from "src/assets/images/logo.png";

export interface LoginProps {
  onClickLoginButton: () => void;
}

const LoginPresentational: React.FC<LoginProps> = (props) => {
  return (
    <div className="login">
      <img className="mx-auto d-block mb-3 logo" src={logo} alt="logo" />
      <Form onSubmit={() => props.onClickLoginButton()}>
        <Form.Group className="mb-3">
          <Form.Label>UserId</Form.Label>
          <Form.Control placeholder="UserId" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Password" />
        </Form.Group>
        <div className="d-grid gap-2">
          <Button variant="primary" type="submit">
            Login
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default LoginPresentational;
