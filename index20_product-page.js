let size_s = document.getElementById("size-s")
let size_m = document.getElementById("size-m")
let size_l = document.getElementById("size-l")
let size_xl = document.getElementById("size-xl")
let size_xxl = document.getElementById("size-xxl")

function selectare() {
    const sizeButtons = [size_s, size_m, size_l, size_xl, size_xxl];

    sizeButtons.forEach(button => {
        button.addEventListener("click", function () {
            // Resetează toate butoanele la culoarea inițială
            sizeButtons.forEach(b => b.style.color = "gray");

            // Marchează butonul selectat cu o culoare (ex: albastru)
            this.style.color = "#0000cc";
            
        });
    });
}


selectare()






const input = document.getElementById('numberOf');
const maxVal = 999;

input.addEventListener('input', () => {
  if (+input.value > maxVal) {
    input.value = maxVal;
  }
});





const image1 = document.getElementById("image_1");
const image2 = document.getElementById("image_2");
const image3 = document.getElementById("image_3");
const mainImage = document.getElementById("main-image");

function actualizeazaImaginea() {
  if (image1.checked) {
    mainImage.src = "product-page-t-shirt/image1.png";  
  } else if (image2.checked) {
    mainImage.src = "product-page-t-shirt/image2.png";
  } else if (image3.checked) {
    mainImage.src = "product-page-t-shirt/image3.png";
  }
}

image1.addEventListener("change", actualizeazaImaginea);
image2.addEventListener("change", actualizeazaImaginea);
image3.addEventListener("change", actualizeazaImaginea);

// Afișează imaginea potrivită la început
actualizeazaImaginea();
