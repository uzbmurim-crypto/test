let products = [
  {
    img: "Screenshot 2026-02-05 at 14.03.30.png",
    price: "3 100 190 so'm",
    oldPrice: "3 400 000 so'm",
    month: "400 990 so'm/oy",
    title: "Redmi 15c",
    rating: "⭐️ 4.9 (1816)"
  },
  {
    img: "Screenshot 2026-02-05 at 14.03.50.png",
    price: "3 200 190 so'm",
    oldPrice: "3 500 990 so'm",
    month: "350 000 so'm/oy",
    title: "Samsung A07",
    rating: "⭐️ 4.9 (808)"
  },
  {
    img: "Screenshot 2026-02-05 at 14.04.03.png",
    price: "13 630 000 so'm",
    oldPrice: "15 000 990 so'm",
    month: "600 399 so'm/oy",
    title: "Iphone 16pro",
    rating: "⭐️ 4.9 (719)"
  }
];

let container = document.getElementById("products");

let.map(el=> { (products.length; i++)
  container.innerHTML +=
    '<div class="card">' +
      '<img src="' + products[i].img + '">' +
      '<div class="badges">' +
        '<span class="green">ORIGINAL</span> ' +
        '<span class="pink">ARZON NARX</span>' +
      '</div>' +
      '<div class="price">' + products[i].price + '</div>' +
      '<div class="old-price">' + products[i].oldPrice + '</div>' +
      '<div class="month">' + products[i].month + '</div>' +
      '<div class="title">' + products[i].title + '</div>' +
      '<div class="rating">' + products[i].rating + '</div>' +
      '<button>Savatga</button>' +
    '</div>';
}) 