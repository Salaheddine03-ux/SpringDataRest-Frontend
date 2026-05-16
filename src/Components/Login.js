import React, { Component } from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import axios from 'axios';

export default class Login extends Component {

    constructor(props) {
        super(props);
        this.state = {
            username: '',
            password: '',
            error: ''
        };
    }

    handleChange = (event) => {
        this.setState({ [event.target.name]: event.target.value });
    };

    handleSubmit = (event) => {
        event.preventDefault();
        axios.post("http://localhost:9090/authenticate", {
            username: this.state.username,
            password: this.state.password
        })
        .then(response => {
            localStorage.setItem('token', response.data);
            window.location.href = '/';
        })
        .catch(error => {
            this.setState({ error: "Identifiants incorrects !" });
        });
    };

    render() {
        return (
            <div style={{ maxWidth: "400px", margin: "100px auto" }}>
                <Card className="border border-dark bg-dark text-white">
                    <Card.Header>
                        <h4>Connexion</h4>
                    </Card.Header>
                    <Card.Body>
                        {this.state.error &&
                            <Alert variant="danger">{this.state.error}</Alert>
                        }
                        <Form onSubmit={this.handleSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label>Username</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="username"
                                    value={this.state.username}
                                    onChange={this.handleChange}
                                    className="bg-dark text-white"
                                    placeholder="Entrez votre username"
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    name="password"
                                    value={this.state.password}
                                    onChange={this.handleChange}
                                    className="bg-dark text-white"
                                    placeholder="Entrez votre password"
                                />
                            </Form.Group>
                            <Button variant="success" type="submit" className="w-100">
                                Se connecter
                            </Button>
                        </Form>
                    </Card.Body>
                </Card>
            </div>
        );
    }
}