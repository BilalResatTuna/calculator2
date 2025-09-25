const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

const operators = ["+","-","*","/","%"]
buttons.forEach(btn=>
{
    btn.addEventListener("click",() =>
    {
        /* else if'ler doğru çünkü her biri farklı sınıftan*/
        if(btn.classList.contains("sil"))
        {
            display.value = "";
        }
        else if (btn.classList.contains("gerial"))
        {
            display.value = display.value.slice(0,-1);
        }
        else if (btn.classList.contains("esittir"))
        {
            try
            {
                let expr = display.value.trim(); /* " 123 + 4 "→ "123 + 4"*/
                while("+-*/%".includes(expr.slice(-1)))
                {
                    expr = expr.slice(0,-1);
                }
                // expr = expr.replace(/[+\-*/%\.\s]+$/, ""); /* +$ → "123+"→"123" "45+." → "45"*/
                display.value=eval(expr) //ekrandaki string ifadeyi hesaplayıp sonucu ekrana yazdırma
            }
            catch
            {
                display.value = "Süleyman";
            }
        }
        else if(btn.classList.contains("SK"))
        {
            return;
        }
        else
        {
            let value = btn.textContent.trim();
            if(operators.includes(value))
            {
                if(display.value === "" || operators.includes(display.value.slice(-1))) return;
            }
            if(value === ".")
            {
                let lastnum = display.value.split(/[+\-*/%]/).pop();
                if(lastnum.includes(".")) return;
            }
            display.value += btn.textContent;
        }
    });
});
const skBtn = document.querySelector(".SK");

skBtn.addEventListener("click", () => {
  // Eski içerikleri gizle
  const main = document.querySelector(".buttons").parentElement; 
  main.style.display = "none";

  // Uyarı ekranı oluştur
  const errorScreen = document.createElement("div");
  errorScreen.id = "error-screen";
  errorScreen.style.position = "fixed";
  errorScreen.style.top = "0";
  errorScreen.style.left = "0";
  errorScreen.style.width = "100%";
  errorScreen.style.height = "100%";
  errorScreen.style.backgroundColor = "red";
  errorScreen.style.color = "white";
  errorScreen.style.fontSize = "2rem";
  errorScreen.style.display = "flex";
  errorScreen.style.alignItems = "center";
  errorScreen.style.justifyContent = "center";
  errorScreen.style.textAlign = "center";
  errorScreen.textContent = "⚠ Site Hatası ⚠ \n Yine Bozdun Süleyman Konak\nİşin Bu Zaten Değil Mi? 🐦‍⬛";

  document.body.appendChild(errorScreen);

  // 3 saniye sonra her şeyi geri getir
  setTimeout(() => {
    errorScreen.remove();
    main.style.display = "block";
  }, 3000);
});
