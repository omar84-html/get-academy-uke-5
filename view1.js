        
       
      updateview();
     
      function updateview() {
        app.innerHTML = `
        <h1>dynamisk brukerprofil</h1>
        <input type="text" id="navn" placeholder="skriv navn"  />
        <input type="number" id="alder" placeholder="skriv alder"/>
        <input type="text" id="farge" placeholder="skriv favorittfarge"/>

        <button onclick="henteinput()">lag profil</button> 
         <p>${tekst}</p>
        
        
        `;

       }

        
         function oppdater(navn, alder, farge){
            tekst.innerHTML = `
            hei, jeg heter ${navn} og er ${alder} år gammel`;
            document.body.style.backgroundColor = farge;
            updateview();
            
         }


        

        
         

        
        
        
        

       
         
 


         