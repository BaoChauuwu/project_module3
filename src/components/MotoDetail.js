import React from 'react'
import { MotoContext } from '../context/MotoContext'
import { useContext } from 'react'
import { useParams } from 'react-router-dom';
import { Row, Col, Card, ListGroup } from 'react-bootstrap';


const MotoDetail = () => {
    const {state} = useContext(MotoContext);
    const {id} = useParams();
    const moto = state.Motorbikes.find(m => m.id === id);
  return (
    <div className="my-4">
      {
        moto ? (
             <Row>
          <Col md={4}>
            <Card>
                <Card.Text>{moto.brand} {moto.model}</Card.Text>
                <Card.Title>{moto.description}</Card.Title>
              <Card.Img variant="top" src={moto.image} />
            </Card>
          </Col>
          <Col md={8}>
            <h2>{moto.title}</h2>
            <ListGroup variant="flush">
              <ListGroup.Item><strong>Year: {moto.year} </strong> | <strong> Price: {moto.price}</strong></ListGroup.Item>
              
            </ListGroup>
          </Col>
        </Row>
        ) : (
            <p>Moto Not Found.</p>
        )
      }
    </div>
  )
}

export default MotoDetail
