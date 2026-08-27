let jsData = [];        
let currentCategory = "all";
let currentSearch = "";
let sortDirection = null; 

fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    jsData = data;


    document.getElementById("productCount").innerText = "Total Products: " + jsData.length;

  
    buildCategoryButtons();

    
    displayProducts(jsData);
  });


function displayProducts(products) {
  const apicard = document.getElementById("apicard");
  apicard.innerHTML = "";

  products.forEach(c => {
    apicard.innerHTML += `
      <div class="card">
        <img src="${c.image}" alt="${c.title}">
        <h3>${c.title}</h3>
        <p>Category: ${c.category}</p>
        <p class="price">$${c.price}</p>
        <p>${c.description.substring(0, 80)}...</p>
        <button onclick="alert('${c.title.replace(/'/g, "")}')">View Product</button>
      </div>
    `;
  });
}



function showFirstFive() {
  const firstFive = jsData.slice(0, 5);
  displayProducts(firstFive);
}


function showExpensiveProducts() {
  const filtered = jsData.filter(c => c.price > 50);
  displayProducts(filtered);
}



function showMenClothing() {
  const filtered = jsData.filter(c => c.category === "men's clothing");
  displayProducts(filtered);
}



document.getElementById("searchBtn").addEventListener("click", () => {
  currentSearch = document.getElementById("searchInput").value.toLowerCase();
  applyFilters();
});


document.getElementById("lowToHigh").addEventListener("click", () => {
  sortDirection = "asc";
  applyFilters();
});

document.getElementById("highToLow").addEventListener("click", () => {
  sortDirection = "desc";
  applyFilters();
});


function buildCategoryButtons() {
  const categories = ["all"];

  jsData.forEach(c => {
    if (!categories.includes(c.category)) {
      categories.push(c.category);
    }
  });

  const container = document.getElementById("categoryButtons");
  container.innerHTML = "";

  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.innerText = cat === "all" ? "All" : cat;
    btn.addEventListener("click", () => {
      currentCategory = cat;
      applyFilters();
    });
    container.appendChild(btn);
  });
}


function applyFilters() {
  let result = jsData;

  // category filter
  if (currentCategory !== "all") {
    result = result.filter(c => c.category === currentCategory);
  }


  if (currentSearch !== "") {
    result = result.filter(c => c.title.toLowerCase().includes(currentSearch));
  }

  
  if (sortDirection === "asc") {
    result = [...result].sort((a, b) => a.price - b.price);
  } else if (sortDirection === "desc") {
    result = [...result].sort((a, b) => b.price - a.price);
  }

  displayProducts(result);
}