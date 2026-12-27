
    let allProducts=[];
    // Fetch Products
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) 
          throw new ("Error fetching products");
        return res.json();
      })
      .then((data) => {
        allProducts = data;
        console.log(data);
        displayProducts(allProducts);
      })
      .catch((err) => {
        console.log(err)
      });

    // Display Products
    function displayProducts(products) {
      const productList = document.getElementById("productList");
      let show = "";
        products.forEach((item) => {
          show += `
            <div class="card">
              <img src="${item.image}" alt="${item.title}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';">
              <div class="card-body">
                <div class="card-category">${item.category}</div>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-description">${item.description}...</p>
                <div class="card-footer">
                  <span class="card-price">$${item.price}</span>
                  <button class="add-to-cart" onclick="addToCart(${item.id})">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          `;
        });
        productList.innerHTML = show;
      }
    

    // Filter Products
    function filterProducts(category) {

      if (category === "all") {
        displayProducts(allProducts);
      } else {
        const filtered = allProducts.filter((product) => product.category === category);
        displayProducts(filtered);
      }
    }