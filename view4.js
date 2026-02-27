updateview();
function updateview(){
app.innerHTML = `

     <input type="text" id="tekst" placeholder="skriv tekst" />
    <input type="text" id="bakgrunnsfarge" placeholder="skriv bakgrunnsfarge" />
    <input type="text" id="tekstfarge" placeholder="skriv tekstfarge" />
    <button onclick="endre()">lag profil</button>`;
}


 function oppdater(tekst, bakgrunnsfarge, tekstfarge){
      app.innerHTML =
          `< button style = background-color :${bakgrunnsfarge}; color ${tekstfarge};"> ${tekst}</button>`;
 }