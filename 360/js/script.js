// simple hover effect for product image

const product = document.getElementById("product")

product.addEventListener("mouseover", function(){

product.style.transform = "scale(1.1)"

})

product.addEventListener("mouseout", function(){

product.style.transform = "scale(1)"

})