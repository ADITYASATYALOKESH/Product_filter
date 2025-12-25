products=[
    {
        productName:"Allen solly",
        category:"Top Wear",
        price:250,
        image:"sweat_shirt.jpg"
    },
    {
        productName:"Brown Men's Jacket",
        category:"Jackets",
        price:3000,
        image:"brown_men's_jacket.webp"
    },
    // {
    //     productName:"Brown Men's Jacket",
    //     category:"Jacket",
    //     price:3000,
    //     image:"brown_men's_jacket.webp"
    // },
    {
        productName:"Denim Men's Jean Pant",
        category:"Bottom wear",
        price:1500,
        image:"denim_pant.jpg"
    },
    {
        productName:"Men's Nike Shoes",
        category:"Shoes",
        price:2000,
        image:"nike_shoe.jpg"
    },
    {
        productName:"Men's Spark Shoes",
        category:"Shoes",
        price:1299,
        image:"spark.webp"
    },
    {
        productName:"Men's Striker Sandals",
        category:"Foot Wear",
        price:600,
        image:"striker.jpg"
    },
    {
        productName:"Men's Crocs",
        category:"Foot Wear",
        price:1500,
        image:"crocs.webp"
    },
    {
        productName:"Men's winter Jacket",
        category:"Jackets",
        price:2500,
        image:"indian_garage.jpg"
    },
    {
        productName:"Women's winter Jacket",
        category:"Jackets",
        price:899,
        image:"bomber_jacket.jpg"
    }

]
for(let garmet of products)
{
    let card=document.createElement("div");
    // card.classList.add("card",garmet.category);
     const categoryClass = garmet.category
        .replace(/\s+/g, "-")
        .toLowerCase();
    card.classList.add("card", categoryClass,"hide");
    let imageContainer=document.createElement("div");
    imageContainer.classList.add("image-container");
    let img=document.createElement("img");
    img.setAttribute("src",garmet.image);
    imageContainer.appendChild(img);
    //container
    let container=document.createElement("div");
    container.classList.add("container");
    //product name
    let name=document.createElement("h5");
    name.classList.add("product-name");
    name.innerText=garmet.productName.toUpperCase();
    container.appendChild(name);
    //product price
    let price=document.createElement('h6');
    price.innerText='₹ '+garmet.price;
    container.appendChild(price);
    card.appendChild(imageContainer);
    card.appendChild(container);
    document.getElementById("products").appendChild(card)
}
const filterProducts=(category)=>{
    let buttons=document.querySelectorAll(".button-items");
    buttons.forEach(button=>{
        if(category.toUpperCase()==button.innerText.toUpperCase())
        {
            button.classList.add('active');
        }
        else{
            button.classList.remove('active');
        }
    });
    //select all cards
    let elements=document.querySelectorAll(".card");
    //loop through all cards
    elements.forEach((element)=>{
        //display all cards on 'all button click
        if(category=='all')
        {
            element.classList.remove("hide");
        }
        else{
            const categoryClass =category.replace(/\s+/g, "-").toLowerCase();
            if(element.classList.contains(categoryClass)){
                element.classList.remove("hide");
            }
            else{
                element.classList.add("hide");
            }
        }
    });
}
//Search button click
document.getElementsByClassName('search')[0].addEventListener('click',()=>{
    //initializations
    let searchInput=document.getElementsByClassName('search-item')[0].value;
    document.getElementsByClassName('search-item')[0].value="";
    let elements=document.querySelectorAll('.product-name');
    let cards=document.querySelectorAll('.card');
    // console.log(searchInput);
    elements.forEach((ele,ind)=>{
        if(ele.innerText.includes(searchInput.toUpperCase())){
           cards[ind].classList.remove('hide'); 
        }
        else{
            cards[ind].classList.add('hide');
        }
    })
});
//Initially display all products
window.onload=()=>{
    filterProducts('all');
}
