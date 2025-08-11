import { MotoContext } from '../context/MotoContext'
import { Card, Row, Col, Container, ListGroup, Button} from 'react-bootstrap';
import { useContext } from 'react';
import { Link } from 'react-router-dom';

const ListMoto = () => {
    const {state} = useContext(MotoContext);
  return (
    <Container className="mt-4">
        <Row>
        {
            state.Motorbikes.map( moto => (
                <Col md={3} key={moto.fluid}>
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src={moto.image} />
                <Card.Body>
                    <Card.Title>Year: {moto.year}</Card.Title>
                    <Card.Text>Price: {moto.price}</Card.Text>
                </Card.Body>
                <ListGroup className="list-group-flush">
                <ListGroup.Item>Stock: {moto.stock}</ListGroup.Item>
                </ListGroup>
                <Button variant="warning" size="sm" className="me-2">
                 <Link to={`/motobikes/moto/${moto.id}`} className="text-decoration-none text-dark">ViewDetail</Link>
                </Button>                  

                </Card>
                </Col>

            ))
        }
        </Row>
    </Container>
  )
}

export default ListMoto
