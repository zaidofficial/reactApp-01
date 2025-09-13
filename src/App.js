import { Button, Card, Col, Container, Row } from 'react-bootstrap';
import './App.css';
import { Footer } from './Footer';
import { Header } from './Header';

function App() {
  return(
    <div className="main">
      <Header/>
        <Container fluid>
          <Container>
            <Row>
              <Col className='text-center col-12 py-4'><h1>Our Courses</h1></Col>
            </Row>
            <Row className="justify-content-center">
              <Col lg={3} md={6} className="mb-4">
                <Card style={{ width: '18rem' }}>
                  <Card.Img variant="top" src="holder.js/100px180" />
                  <Card.Body>
                    <Card.Title>HTML</Card.Title>
                    <Card.Text>
                      Some quick example text to build on the card title and make up the
                      bulk of the card's content.
                    </Card.Text>
                    <Button variant="primary">Enroll Now</Button>
                  </Card.Body>
                </Card>
              </Col>
              <Col lg={3} md={6} className="mb-4">
                <Card style={{ width: '18rem' }}>
                  <Card.Img variant="top" src="holder.js/100px180" />
                  <Card.Body>
                    <Card.Title>CSS</Card.Title>
                    <Card.Text>
                      Some quick example text to build on the card title and make up the
                      bulk of the card's content.
                    </Card.Text>
                    <Button variant="primary">Enroll Now</Button>
                  </Card.Body>
                </Card>
              </Col>

              <Col lg={3} md={6} className="mb-4">
                <Card style={{ width: '18rem' }}>
                  <Card.Img variant="top" src="holder.js/100px180" />
                  <Card.Body>
                    <Card.Title>JavaScript</Card.Title>
                    <Card.Text>
                      Some quick example text to build on the card title and make up the
                      bulk of the card's content.
                    </Card.Text>
                    <Button variant="primary">Enroll Now</Button>
                  </Card.Body>
                </Card>
              </Col>

              <Col lg={3} md={6} className="mb-4">
                <Card style={{ width: '18rem' }}>
                  <Card.Img variant="top" src="holder.js/100px180" />
                  <Card.Body>
                    <Card.Title>React.js</Card.Title>
                    <Card.Text>
                      Some quick example text to build on the card title and make up the
                      bulk of the card's content.
                    </Card.Text>
                    <Button variant="primary">Enroll Now</Button>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </Container>
      <Footer/>
    </div>
  )
}

export default App;
