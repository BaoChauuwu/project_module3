import React, { useContext } from 'react'
import { useState } from 'react'
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { MotoContext } from '../context/MotoContext';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
    const {state} = useContext(MotoContext)
    const navigate = useNavigate();

    const [formData,setData] = useState({
        userName:'',
        passWord: '',
    })
    const handleChange= (e) =>{
        const {name,value} = e.target;
        setData((prev ) =>({
            ...prev,
            [name]:value,
        }))
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if(state.UserAccounts.map(account => (account.username === formData.userName) &&(account.password===formData.passWord))){
            alert('Welcome! ' +formData.userName + 'login succesful!')
                navigate('/motobikes')
        }
        setData({
            userName: '',
            passWord:'',
        })
    }
  return (
     <Container>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Login Form</h2>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={3}>
              <Form.Label>Username</Form.Label>
            </Col>
            <Col md={9}>
              <Form.Control
                type="text"
                name="userName"
                placeholder="Enter username"
                value={formData.userName}
                onChange={handleChange}
                required
              />
            </Col>
          </Row>
          <br/>
          <Row>
            <Col md={3}>
              <Form.Label>Password</Form.Label>
            </Col>
            <Col md={9}>
              <Form.Control
                type="text"
                name="password"
                placeholder="Enter password"
                value={formData.passWord}
                onChange={handleChange}
                required
              />
            </Col>
          </Row>
          <br />

          <Row>
            <Col style={{ textAlign: 'center' }}>

            <Button variant="primary" type="submit" >
                Cancel
            </Button>
              
              <Button variant="primary" type="submit">
                Login
              </Button>

              
            </Col>
          </Row>
        </Form>
      </Container>
  )
}

export default LoginForm
