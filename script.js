window.addEventListener("DOMContentLoaded", () => {
      const secretSentence = "SEEK THEM HIDDEN EYES";
      const input = document.getElementById("secretInput");
      const button = document.getElementById("goButton");

      
      button.disabled = true;

      input.addEventListener("input", () => {
        
        const normalizedInput = input.value.trim().replace(/\s+/g, ' ').toUpperCase();

        if(normalizedInput === secretSentence){
          button.disabled = false;
        } else {
          button.disabled = true;
        }
      });

      button.addEventListener("click", () => {
        
        window.location.href = "TheEnd.html";
      });
    });

    

  document.getElementById("quitBtn").addEventListener("click", () => {
    window.close(); 
  });