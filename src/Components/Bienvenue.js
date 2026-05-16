import React from 'react';

export default class Bienvenue extends React.Component {
  render() {
    return (
      <div className="p-5 mb-4 bg-dark text-white rounded-3">
        <h1>Bienvenue dans votre Magasin de Voitures</h1>
        <blockquote className="blockquote mb-0">
          <p>Le meilleur de nos voitures est exposé près de chez vous</p>
          <footer className="blockquote-footer text-white">Master MIOLA</footer>
        </blockquote>
      </div>
    );
  }
}