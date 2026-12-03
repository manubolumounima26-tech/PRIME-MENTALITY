
const items=[
["Black T-Shirt",999],
["White T-Shirt",899],
["Black Hoodie",1799]
];
const box=document.getElementById("products");
items.forEach(([name,price])=>{
const card=document.createElement("div");
card.className="product";
card.innerHTML=`<h3>${name}</h3>
<p>₹${price}</p>
<button>Add to Cart</button>`;
box.appendChild(card);
});
