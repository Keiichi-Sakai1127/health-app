import React from "react";
import "./login.css";
import { Button, Form } from "react-bootstrap";
import Logo from "src/assets/images/logo.png";

export interface LoginPresentationalProps {
  onClickLoginButton: () => void;
}

const LoginPresentational: React.FC<LoginPresentationalProps> = (props) => {
  return (
    <div className="login">
      <img className="mx-auto d-block mb-3 logo" src={Logo} alt="logo" />
      <Form>
        <Form.Group className="mb-3" onSubmit={() => props.onClickLoginButton()}>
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
