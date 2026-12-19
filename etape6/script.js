//utiliser le mode stricte pour signaler les var nons définies avec Let,Cont ou Var (slide 51)
"use strict";

//Déclarer la variable "total_points" et l'initialiser à 0
let total_points = 0;

//Tableau persons (slide 40)
const persons = [
                 {nom: "nom-1", prenom: "prenom-1", points: 5 },
                 {nom: "nom-2", prenom: "prenom-2", points: 10 },
                 {nom: "nom-3", prenom: "prenom-3", points: 15 }
];

//Déclarer et initialiser le compteur de lignes à 0
let lignes = 0;

//fonction init qui parcours le tableau persons et cree une ligne pour chaque personne (slide 45)
function init(){
    // on utilise la boucle for (slide 44)
    for (const person of persons){
        //appeler la fonction doInsert qui creer une ligne pour une personne
        doInsert(person.nom, person.prenom, person.points);
    }
}

//fonction doInsert qui appelle doInsertRowTable pour creer une ligne d'une personne avec les valeurs de ses attributs
function doInsert(nom, prenom, points){
    //Rajouter points (passé en paramètre) (slide 41)
    total_points += points;
    //Incrémenter le compteur lignes de 1 (slide 41)
    lignes++;
    //l'affecter à num
    const num = lignes;
    //Appel de doInsertRowTable avec les paramètres appropriés
    doInsertRowTable(num, nom, prenom, points);
    //Appel de la fonction update_summary()
    update_summary();
}


//fonction qui permet d'insérer une nouvelle ligne dans le tableau (slide 45)
function doInsertRowTable(num, nom, prenom, points){
    
    //Récupérer l'élément tableau par son nom de balise (slide 66)
    const table = document.getElementsByTagName("table")[0];
    
    //Créer un élément de type tr (ligne de tableau) par son nom de balise (slide 104)
    const row = document.createElement("tr");
    
    //Affecter à l'élément row la valeur "row" à son attribut "class" en utilisant la méthode setAttribute (slide 107)
    row.setAttribute("class", "row");
    
    //Créer 5 éléments de type td (colonne de tableau) (slide 104)
    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");
    
    /*Remplir le contenu de chaque colonne avec les paramètres de la fonnction num,nom,prenom,points en utilisant innerText (slide 91)*/
    col1.innerText = num;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;
    // col5 contient un élément input dont l'attribut vaut checkbox ; qu'on doit créer (slide 104)
    const checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    //l'ajouter dans col5 (slide 104)
    col5.append(checkbox);
    
    /*En utilisant la méthode setAttribute, affecter les classes correspondantes pour chaque colonne (slide 107)*/
    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");
    
    //Rajouter les colonnes à la ligne row avec la méthode append (slide 104)
    row.append(col1);
    row.append(col2);
    row.append(col3);
    row.append(col4);
    row.append(col5);
    
    //Rajouter la ligne row au tableau table (slide 104)
    table.append(row);
}

//fonction consoleTableau qui affiche le cotenu du tableau persons dans la console (slide 33)
function consoleTableau(){
    console.log(persons);
}

//fonction update_summary qui va mettre à jour le résumé
function update_summary(){
    //Récupérer l'élément id= p1 (slide 108)
    const element_lignes = document.getElementById("p1");
    //Récupérer l'élément id= p3 (slide 108)
    const element_points = document.getElementById("p3");
    //modifier le contenu de element_lignes pour afficher le nombre de lignes avec innertext (slide 91)
    element_lignes.innerText = lignes + " ligne(s)";
    //modifier le contenu de element_points pour afficher le taotal des points avec innertext (slide 91)
    element_points.innerText = "Total point(s) = " + total_points;
}

//fonction doNewdata()
function doNewData(){
    //Récupérer l'élément id = form_nom (slide 108)
    const elt_nom = document.getElementById("form_nom");
    //Récupérer l'élément id = form_prenom (slide 108)
    const elt_prenom = document.getElementById("form_prenom");
    //Récupérer l'élément id = form_points (slide 108)
    const elt_points = document.getElementById("form_points");
    
    //Accéder à l'attribut value de elt_nom et le stocker dans "nom"
    const nom = elt_nom.value;
    //Accéder à l'attribut value de elt_prenom et le stocker dans "nom"
    const prenom = elt_prenom.value;
    //Accéder à l'attribut value de elt_points et le stocker dans "nom"
    const points = parseInt(elt_points.value);
    
    //Vérifier si les champs nom, prenom ou points sont des chaines vides avec if (slide 42)
    if (nom == "" || prenom == "" || Number.isNaN(points)) {
        //utiliser la méthode alerte de window pour afficher le message (slide 116)
        alert("Formulaire incomplet !");
        
    }else{ //traitement d'ajout normal
        
        //Appeler doInsert avec les nouvelles données récupérées
        doInsert(nom,prenom,points);
        
        //Insérer les nouvelles données dans le tableau persons
        persons.push({nom: nom, prenom: prenom, points: points});
        
        //Remettre le contenu des éléments elt_nom, form_prenom, form_points à vide (attribut value) (slide 107 )
        elt_nom.value = "";
        form_prenom.value = "";
        form_points.value = "";
    }
    
}

//fonction deleteRow qui efface une ligne personne
function deleteRow(){
    //Étape 1 : Si le tableau est vide ( variable lignes == 0) afficher un message d'alerte et sortir de la fonction
    //condition if (slide 42)
    if (lignes == 0){
        //Afficher message d'alerte window (slide 116)
        alert("Le tableau est vide, il n'y a rien à supprimer !");
        //sortir de la fonction
        return;
    }
    
    //Étape 2 : Récupérer le tableau et la liste des checkboxs cochées
    //(slide 66)
    const table = document.getElementsByTagName("table")[0];
    //utiliser un sélecteur CSS (slide 76)
    const checkboxes = table.querySelectorAll(".col_chkbox input");
    
    //Étape 3 : Si aucune checkbox n'est cochée , afficher un message et sortir de la fonction
    //On déclare une variable booléenne chk initialisée à false
    let chk = false;
    //Parcourir les checkboxes avec une boucle (slide 44)
    for (const checkbox of checkboxes){
        //Accéder à la propiété checked de chaque checkbox (slide 93)
        if(checkbox.checked){ //si une checkbox est checkée
            chk = true; // la variable aura une valeur true
        }
    }
    //Vérifier si aucune checkbox n'est checkée
    if (chk == false){
        //message d'alerte (slide 116)
        alert("Sélectionnez au moins une ligne !");
        //sortir de la fonction
        return;
    }
    
    //Étape 4 : Demander une confirmation à l'utilisateur
    //On utilise prompt (slide 116)
    const response = prompt('Tapez "OUI" pour confirmer la suppression.');
    //Si l'utilisateur n'écrit pas OUI ou clique sur annuler, sortir de la fonction
    if (response != "OUI"){
        return;
    }
    
    //Étape 5 : Récupérer toutes les lignes du tableau (slide 66)
    const rows = table.getElementsByTagName("tr");
    
    //Étape 6 :
    //Parcourir chaque ligne à partir de la dernière , on utilise une boucle for (slide 44)
    for(let i= rows.length - 1; i >= 1; i--){
        //Vérifier si la checkbox est cochée
        const checkbox = rows[i].querySelector(".col_chkbox input");
        
        if(checkbox.checked){
            //Récupérer les cellules de la ligne (slide 66)
            const cells = rows[i].getElementsByTagName("td");
            //Récupérer la valeur des points dans la 4ème cellule
            const points = parseInt(cells[3].innerText);
            //Soustraire les points du total (slide 41)
            total_points -= points;
            //Décrementer la variable lignes (slide 41)
            lignes--;
            //supprimer la ligne du DOM (slide 100)
            rows[i].remove();
            //Supprimer la même entrée dans le tableau persons (slide 38)
            persons.splice(i - 1, 1);
        }
    }
    //Étape 7 : Afficher un message de succès et mettre à jour le résumé (slide 116)
    alert("Suppression effectuée avec succès !");
    update_summary();
    
}

//appeler la fonction init() pour innitialiser le tableau
init();

