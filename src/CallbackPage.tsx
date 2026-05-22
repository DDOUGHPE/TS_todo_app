import { Col, Container } from "react-bootstrap";
import LoginButton from "./components/LoginButton";
import LogoutButton from "./components/LogoutButton";


const LandingPage: React.FC = () => {
  return (
    <Container>
      <Col>
        <h1>LOGIN TO YOUR TO DO LIST</h1>
        <LoginButton />
        <LogoutButton />
      </Col>
    </Container>
  );
};

export default LandingPage;