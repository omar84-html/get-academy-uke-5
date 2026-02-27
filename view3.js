updateview();
function updateview(){
    app.innerHTML = `  
    <input type="number" id="tall1" placeholder="skriv tall 1" />
    <input type="number" id="tall2" placeholder="skriv rabatt %" />

    <button onclick="rabatt()">regn ut</button>
    
    <p>${tekst}</p>`;

}


function oppdater(tall1,tall2,svar){
    tekst = `${tall1} -${tall2}% = ${svar}kr `;
    updateview();
}
 