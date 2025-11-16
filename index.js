let bg = document.getElementById("bg")
let search = document.getElementById("search")
let products = []

function displayCards(data){
    for(let product of data){
       let div = document.createElement("div");
       bg.appendChild(div);
       
       let img=document.createElement("img");
       img.src=product.image;
       div.appendChild(img);

        let h3 = document.createElement("h3");
        h3.textContent = product.title;
        div.appendChild(h3);

        let  p = document.createElement("p");
        p.textContent = product.description;
        div.appendChild(p);

        let h4 = document.createElement("h4");
        h4.textContent = "price: $"+product.price;
        div.appendChild(h4);

        let h5 = document.createElement("h5");
        h5.textContent = "rating:-"+product.rating.rate 
        div.appendChild(h5);

        let button = document.createElement("button");
        button.textContent = "Add to Cart";
        div.appendChild(button);
               button.onclick = ()=>{
            products.push(product);
            localStorage.setItem("cart",JSON.stringify(products))
        }

     
    }

}
let productDetails = []
async function fetchData(){
    try {
        let response= await fetch('https://fakestoreapi.com/products')
        let jsonData= await response.json();
        displayCards(jsonData)
    } catch (error) {
     console.log(error)   
    }
}

search.onkeyup=(event)=>{
    bg.innerHTML="";
    filterData = productDetails.filter(item=>{
        return item.title.includes(event.target.value)
    })
    displayCards(filterData);
}

fetchData()