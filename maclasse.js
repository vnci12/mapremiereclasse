/**
 * j'apprends a créer des classe javaScript
 */

/**
 * comment déclarer une classe ?
 * pour déclarer,
 * 1. je commence par le mot-clé class.
 * 2. je donne un nom à la classe. le nom de la classe dois commencer par une majuscule.
 * 3. je définis les propriétés et les méthodes de la class
 */

//ma classe personne
class Personne {
    /**
     * propriétés de la classe Personne
     * je définis le constructeur de la classe Personne
     * la propriété de la personne 
     * @param {*} nomPersonne 
     * @param {*} villagePersonne 
     * @param {*} anneeNaissance 
     */
    constructor(nomPersonne, villagePersonne, anneeNaissance) {
        this.nom = nomPersonne;
        this.village = villagePersonne;
        this.anneeNaissance = anneeNaissance;
    }

    age() {
        let monAge = new Date().getFullYear() - this.anneeNaissance;

        alert("Vous avez " + monAge + " ans");
        return monAge;
    }

    bienvenue() {
        alert("Bienvenue " + this.nom);
    }
};

//j'utilise la classe Personne pour créer deux instances (exemplaires) de Personne.
// Notre première personne s'appelle Ali, il habite à Combani, il est né en 1999.
let personne1 = new Personne("Ali", "Combani", 1999);

personne1.bienvenue();

console.log(personne1);
console.log(personne1.age());

// Notre deuxième personne s'appelle Fatima, elle habite à Chiconi, elle est née en 2014.
let personne2 = new Personne("Fatima", "Chiconi", 2014);

console.log(personne2);
