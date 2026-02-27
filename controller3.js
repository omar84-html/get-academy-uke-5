function rabatt() {
         tall1 = document.getElementById("tall1").value;
         tall2 = document.getElementById("tall2").value;

         svar = tall1 - (tall1 * tall2) / 100;
        oppdater(tall1,tall2,svar); 
        }
