import React, { Component } from 'react';
import { Card, Form, Button } from 'react-bootstrap';
import axios from '../AxiosConfig';

export default class Chat extends Component {
    constructor(props) {
        super(props);
        this.state = {
            message: '',
            conversation: [],
            loading: false
        };
    }

    handleChange = (event) => {
        this.setState({ message: event.target.value });
    };

    sendMessage = (event) => {
        event.preventDefault();
        const userMessage = this.state.message;
        if (!userMessage.trim()) return;

        this.setState(prev => ({
            conversation: [...prev.conversation,
                { role: 'user', text: userMessage }
            ],
            message: '',
            loading: true
        }));

        axios.post("/ai/chat", { message: userMessage })
            .then(response => {
                this.setState(prev => ({
                    conversation: [...prev.conversation,
                        { role: 'bot', text: response.data }
                    ],
                    loading: false
                }));
            })
            .catch(error => {
                this.setState(prev => ({
                    conversation: [...prev.conversation,
                        { role: 'bot', text: "Erreur de connexion." }
                    ],
                    loading: false
                }));
            });
    };

    render() {
        return (
            <Card className="border border-dark bg-dark text-white">
                <Card.Header>
                    <b>Assistant IA — Magasin de Voitures</b>
                </Card.Header>
                <Card.Body style={{ height: "400px", overflowY: "scroll" }}>
                    {this.state.conversation.length === 0 &&
                        <p className="text-muted text-center">
                            Posez une question sur nos voitures !
                        </p>
                    }
                    {this.state.conversation.map((msg, index) => (
                        <div key={index} style={{
                            textAlign: msg.role === 'user' ? 'right' : 'left',
                            marginBottom: '10px'
                        }}>
                            <span style={{
                                display: 'inline-block',
                                padding: '8px 12px',
                                borderRadius: '10px',
                                backgroundColor: msg.role === 'user' ? '#6c757d' : '#28a745',
                                color: 'white',
                                maxWidth: '70%',
                                whiteSpace: 'pre-line'
                            }}>
                                {msg.text}
                            </span>
                        </div>
                    ))}
                    {this.state.loading &&
                        <div style={{ textAlign: 'left' }}>
                            <span style={{
                                display: 'inline-block',
                                padding: '8px 12px',
                                borderRadius: '10px',
                                backgroundColor: '#28a745',
                                color: 'white'
                            }}>
                                En cours...
                            </span>
                        </div>
                    }
                </Card.Body>
                <Card.Footer>
                    <Form onSubmit={this.sendMessage}>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <Form.Control
                                type="text"
                                value={this.state.message}
                                onChange={this.handleChange}
                                className="bg-dark text-white"
                                placeholder="Posez votre question..."
                            />
                            <Button variant="success" type="submit">
                                Envoyer
                            </Button>
                        </div>
                    </Form>
                </Card.Footer>
            </Card>
        );
    }
}