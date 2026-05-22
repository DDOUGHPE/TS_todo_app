import { useContext, useState } from 'react';
import SetTaskContext from './components/Context/SetTaskContext';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const SaveTaskSet: React.FC = () => {
  window.location.href = '/task-set';
  const { taskSet, setTaskSet } = useContext(SetTaskContext);
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (taskSet.trim() !== '') {
      setTaskSet(taskSet);
      window.localStorage.setItem('taskSet', taskSet);
      window.localStorage.setItem('taskSetSaved', 'true');
      navigate('/task-set');
    }
  };


  return (
    <Container className="vh-100">
      <Row className="justify-content-center align-items-center h-100">
        <Col md={5}>
          <Form onSubmit={handleSubmit} className="p-4 border rounded">
            <Form.Group controlId="usernameInput" className="mb-3">
              <Form.Label>Name Task Set</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter name for task set"
                value={taskSet}
                onChange={(e) => setTaskSet(e.target.value)}
              />
            </Form.Group>
            <Button variant="primary" type="submit"  className="w-100">
              Save Task Set
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default SaveTaskSet;