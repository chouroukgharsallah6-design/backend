class Request {
  constructor({
    id,
    nom,
    prenom,
    cin,
    passport,
    entreprise,
    motif,
    dateDebut,
    dateFin,
    vehicule
  }) {
    this.id = id;
    this.nom = nom;
    this.prenom = prenom;
    this.cin = cin;
    this.passport = passport;
    this.entreprise = entreprise;
    this.motif = motif;
    this.dateDebut = dateDebut;
    this.dateFin = dateFin;
    this.vehicule = vehicule || null;

    this.status = "en_attente";
    this.createdAt = new Date();
  }
}

module.exports = Request;