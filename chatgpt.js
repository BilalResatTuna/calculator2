// Ekranı seçiyoruz
const display = document.getElementById("display"); // HTML'deki input veya textarea elementini seçip display değişkenine atıyoruz

// Tüm butonları seçiyoruz
const buttons = document.querySelectorAll("button"); // Sayfadaki tüm <button> elementlerini seçip buttons değişkenine NodeList olarak atıyoruz

// Her butona tıklanınca ne olacak?
buttons.forEach(btn => { // Tüm butonlar için tek tek işlem uygulamak üzere döngü başlatıyoruz
  btn.addEventListener("click", () => { // Her buton tıklandığında çalışacak bir event listener ekliyoruz
    if (btn.classList.contains("clear")) { // Eğer tıklanan butonun sınıfı "clear" ise
      // "C" basılırsa ekran tamamen temizlenir
      display.value = ""; // Ekrandaki değeri boş string yaparak temizliyoruz
    } 
    else if (btn.classList.contains("backspace")) { // Eğer tıklanan butonun sınıfı "backspace" ise
      // "⌫" basılırsa son karakter silinir
      display.value = display.value.slice(0, -1); // Ekrandaki stringin son karakterini kaldırıyoruz
    }
    else if (btn.classList.contains("equal")) { // Eğer tıklanan butonun sınıfı "equal" ise
      // "=" basılırsa sonucu hesapla
      try {
        display.value = eval(display.value); // eval fonksiyonu ile ekrandaki string ifadeyi hesaplayıp sonucu ekrana yazıyoruz
      } catch {
        display.value = "Hata"; // Eğer hesaplama sırasında hata olursa ekrana "Hata" yazıyoruz
      }
    } 
    else { // Diğer tüm butonlar için
      // Diğer butonlar basıldığında ekrana ekle
      display.value += btn.textContent; // Tıklanan butonun üzerindeki yazıyı ekrana ekliyoruz
    }
  });
});
