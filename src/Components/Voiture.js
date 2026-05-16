import React, { Component } from 'react';
import { Card, Form, Col, Button, Row } from 'react-bootstrap';import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlusSquare, faSave, faUndo } from '@fortawesome/free-solid-svg-icons';
import axios from '../AxiosConfig';
import MyToast from './myToast';
import { useParams, useNavigate } from 'react-router-dom';

// Wrapper pour injecter les params dans un class component
function VoitureWrapper(props) {
  const params = useParams();
  const navigate = useNavigate();
  return <VoitureClass {...props} params={params} navigate={navigate} />;
}

class VoitureClass extends Component {
  constructor(props) {
    super(props);
    this.state = this.initialState;
    this.voitureChange = this.voitureChange.bind(this);
    this.submitVoiture = this.submitVoiture.bind(this);
  }

  initialState = {
    id: '', marque: '', modele: '', couleur: '',
    immatricule: '', prix: '', annee: '', show: false
  };

  componentDidMount() {
      const voitureId = this.props.params.id;
      console.log("VoitureId:", voitureId);
      if (voitureId) {
        axios.get("/voitures/" + voitureId)
            .then(response => {
                console.log("Data:", response.data);
                this.setState({
                    id: response.data.id,
                    marque: response.data.marque,
                    modele: response.data.modele,
                    couleur: response.data.couleur,
                    immatricule: response.data.immatricule,
                    annee: response.data.annee,
                    prix: response.data.prix
                });
            })
            .catch(error => console.log("Erreur:", error));
    }
  }

  resetVoiture = () => {
    this.setState(() => this.initialState);
  };

  voitureChange = event => {
    this.setState({ [event.target.name]: event.target.value });
  };

  submitVoiture = event => {
    event.preventDefault();
    const voiture = {
      marque: this.state.marque, modele: this.state.modele,
      couleur: this.state.couleur, immatricule: this.state.immatricule,
      annee: this.state.annee, prix: this.state.prix
    };
    const voitureId = this.props.params.id;
    const url = "/voitures" + (voitureId ? "/" + voitureId : "");
    const method = voitureId ? axios.put : axios.post;

    method(url, voiture).then(response => {
      if (response.data != null) {
        this.setState({ show: true });
        setTimeout(() => this.setState({ show: false }), 3000);
        if (!voitureId) this.setState(this.initialState);
      }
    });
  };

  render() {
    const { marque, modele, couleur, immatricule, prix, annee } = this.state;
    return (
      <div>
        <div style={{ display: this.state.show ? "block" : "none" }}>
          <MyToast children={{ show: this.state.show, message: "Voiture enregistrée avec succès.", type: "success" }} />
        </div>
        <Card className="border border-dark bg-dark text-white">
          <Card.Header>
            <FontAwesomeIcon icon={faPlusSquare} /> Ajouter une Voiture
          </Card.Header>
          <Form onReset={this.resetVoiture} onSubmit={this.submitVoiture}>
            <Card.Body>
              <Row className="mb-3">
                <Form.Group as={Col} controlId="formGridMarque">
                  <Form.Label>Marque</Form.Label>
                  <Form.Control required name="marque" type="text"
                    value={marque} autoComplete="off" onChange={this.voitureChange}
                    className="bg-dark text-white" placeholder="Entrez Marque" />
                </Form.Group>
                <Form.Group as={Col} controlId="formGridModele">
                  <Form.Label>Modele</Form.Label>
                  <Form.Control required name="modele" type="text"
                    value={modele} autoComplete="off" onChange={this.voitureChange}
                    className="bg-dark text-white" placeholder="Entrez Modele" />
                </Form.Group>
                <Form.Group as={Col} controlId="formGridCouleur">
                  <Form.Label>Couleur</Form.Label>
                  <Form.Control required name="couleur" type="text"
                    value={couleur} autoComplete="off" onChange={this.voitureChange}
                    className="bg-dark text-white" placeholder="Entrez Couleur" />
                </Form.Group>
              </Row>
              <Row className="mb-3">
                <Form.Group as={Col} controlId="formGridImmatricule">
                  <Form.Label>Immatricule</Form.Label>
                  <Form.Control required name="immatricule" type="text"
                    value={immatricule} autoComplete="off" onChange={this.voitureChange}
                    className="bg-dark text-white" placeholder="Entrez Immatricule" />
                </Form.Group>
                <Form.Group as={Col} controlId="formGridPrix">
                  <Form.Label>Prix</Form.Label>
                  <Form.Control required name="prix" type="number"
                    value={prix} autoComplete="off" onChange={this.voitureChange}
                    className="bg-dark text-white" placeholder="Entrez Prix" />
                </Form.Group>
                <Form.Group as={Col} controlId="formGridAnnee">
                  <Form.Label>Annee</Form.Label>
                  <Form.Control required name="annee" type="number"
                    value={annee} autoComplete="off" onChange={this.voitureChange}
                    className="bg-dark text-white" placeholder="Entrez Annee" />
                </Form.Group>
              </Row>
            </Card.Body>
            <Card.Footer style={{ textAlign: "right" }}>
              <Button size="sm" variant="success" type="submit">
                <FontAwesomeIcon icon={faSave} /> Submit
              </Button>{' '}
              <Button size="sm" variant="info" type="reset">
                <FontAwesomeIcon icon={faUndo} /> Reset
              </Button>
            </Card.Footer>
          </Form>
        </Card>
      </div>
    );
  }
}

export default VoitureWrapper;