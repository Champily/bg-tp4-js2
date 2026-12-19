//utiliser le mode stricte pour signaler les var nons définies avec Let,Cont ou Var (slide 51)
"use strict";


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
