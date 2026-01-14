// Classe Voiture pour définir une voiture
class Voiture {
	constructor(nombrePedales, boiteVitesse, couleur, nombrePortes, nombreSieges, volant, nombreRoues) {
		this.nombrePedales = nombrePedales;
		this.boiteVitesse = boiteVitesse;
        this.couleur = couleur;
		this.nombrePortes = nombrePortes;
		this.nombreSieges = nombreSieges;
		this.volant = volant;
		this.nombreRoues = nombreRoues;
	}

    demarrer() {
        console.log("La voiture démarre");
    }

    arreter() {
        console.log("La voiture s'arrête");
    }

    klaxonner() {
        console.log("La voiture klaxonne");
    }

    allumerPhare() {
        console.log("Les phares sont allumés");
    }

    essuyeGlace() {
        console.log("Les essuie-glaces sont en marche");
    }
}

// Exemple d'utilisation:
// let voiture1 = new Voiture('Toyota', 'Corolla', 2020, 'Rouge');
// maVoiture.afficherInfos();

let voiture1 = new Voiture(3, 'manuel', 'rouge', 4, 5, 'standard', 4);

voiture1.demarrer();
voiture1.klaxonner();
voiture1.allumerPhare();
voiture1.essuyeGlace();
voiture1.arreter();

console.log(voiture1);

let voiture2 = new Voiture(2, 'automatique', 'bleu', 2, 2, 'sport', 4);



console.log(voiture2);