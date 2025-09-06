 const screen = document.getElementById("screen");
    const buttons = document.querySelectorAll(".buttons input");

    let current = "";
    let resetNext = false;

    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        const value = btn.value;

        if (value === "C") {
          current = "";
          screen.textContent = "0";
        } 
        else if (value === "=") {
          try {
            current = eval(current.replace("%","/100"));
            screen.textContent = current;
          } catch {
            screen.textContent = "Erreur";
            current = "";
          }
        } 
        else if (value === "√") {
          current = Math.sqrt(eval(current)).toString();
          screen.textContent = current;
        } 
        else if (value === "x²") {
          current = Math.pow(eval(current), 2).toString();
          screen.textContent = current;
        } 
        else {
          current += value;
          screen.textContent = current;
        }
      });
    });