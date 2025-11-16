let bg = document.getElementById("bg") 
function getCartDetails(){
    let getData=localStorage.getItem("cart");
    if(getData==null){
        return []

    }else{
        return JSON.parse(getData)
    }
}
let cart = getCartDetails();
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
        button.textContent = "remove";
        div.appendChild(button);
        
        button.onclick = ()=>{
       bg.removeChild(div);

        }

    }
    }
    displayCards(cart)