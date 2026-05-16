import React from 'react';
import { Navbar, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default class NavigationBar extends React.Component {

    logout = () => {
        localStorage.removeItem('token');
        window.location.href = '/login';
    };

    render() {
        const token = localStorage.getItem('token');
        return (
            <Navbar bg="dark" variant="dark">
                <Link to={"/"} className="navbar-brand">
                    MIOLA Shop
                </Link>
                <Nav className="mr-auto">
                    {token && <>
                        <Link to={"add"} className="nav-link">Ajouter une voiture</Link>
                        <Link to={"list"} className="nav-link">Liste des Voitures</Link>
                        <Link to={"chat"} className="nav-link">Assistant IA</Link>
                    </>}
                </Nav>
                <Nav className="ml-auto">
                    {token ?
                        <button onClick={this.logout} className="btn btn-outline-danger btn-sm">
                            Déconnexion
                        </button>
                        :
                        <Link to={"/login"} className="nav-link">Connexion</Link>
                        
                        
                    }
                </Nav>
            </Navbar>
        );
    }
}