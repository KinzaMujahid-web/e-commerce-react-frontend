const products = [
  {
    id: 1,
    title: "Female Ring",
    price: 200,
    category: "Accessories",
    image: "/src/assets/acces1.jpg",
  },
  {
    id: 2,
    title: "Female Gold Bracelet",
    price: 1000,
    category: "Accessories",
    image: "/src/assets/acces2.jpg",
  },
  {
    id: 3,
    title: "Women Glasses",
    price: 1500,
    category: "Accessories",
    image: "/src/assets/acces3.jpg",
  },
  {
    id: 4,
    title: "Men Glasses",
    price: 2000,
    category: "Accessories",
    image: "/src/assets/acces4.jpg",
  },
  {
    id: 5,
    title: "Women Watch",
    price: 2500,
    category: "Accessories",
    image: "/src/assets/acces5.jpg",
  },
  {
    id: 6,
    title: "Women Bangles",
    price: 800,
    category: "Accessories",
    image: "/src/assets/acces6.jpg",
  },
  {
    id: 7,
    title: "Men Wallet",
    price: 2200,
    category: "Accessories",
    image: "/src/assets/access7.jpg",
  },
  {
    id: 8,
    title: "White Headphone",
    price: 12000,
    category: "Electronics",
    image: "/src/assets/elect1.jpg",
  },
  {
    id: 9,
    title: "Mobile Charger",
    price: 2000,
    category: "Electronics",
    image: "/src/assets/elect2.jpg",
  },
  {
    id: 10,
    title: "Canon Printer",
    price: 52000,
    category: "Electronics",
    image: "/src/assets/elect3.jpg",
  },
  {
    id: 11,
    title: "Digital Clock",
    price: 7000,
    category: "Electronics",
    image: "/src/assets/elect4.jpg",
  },
  {
    id: 12,
    title: "Smart Phone",
    price: 92000,
    category: "Electronics",
    image: "/src/assets/elect5.jpg",
  },
  {
    id: 13,
    title: "Keyboard",
    price: 12000,
    category: "Electronics",
    image: "/src/assets/elect6.jpg",
  },

  // Home
  {
    id: 14,
    title: "Book Shelf",
    price: 2500,
    category: "Home",
    image: "/src/assets/home1.jpg",
  },
  {
    id: 15,
    title: "Flower Lamp",
    price: 4500,
    category: "Home",
    image: "/src/assets/home4.jpg",
  },
  {
    id: 16,
    title: "Mirror",
    price: 10500,
    category: "Home",
    image: "/src/assets/home2.jpg",
  },
  {
    id: 17,
    title: "Beige Couch",
    price: 22500,
    category: "Home",
    image: "/src/assets/home3.jpg",
  },
  {
    id: 18,
    title: "Flower Vase",
    price: 2000,
    category: "Home",
    image: "/src/assets/home5.jpg",
  },
  {
    id: 19,
    title: "Tissue Box",
    price: 3000,
    category: "Home",
    image: "/src/assets/home6.jpg",
  },

  // Fashion
  {
    id: 20,
    title: "Cargo Pants",
    price: 3500,
    category: "Fashion",
    image: "/src/assets/fashion2.jpg",
  },
  {
    id: 21,
    title: "Women Jacket",
    price: 13000,
    category: "Fashion",
    image: "/src/assets/fashion3.jpg",
  },
  {
    id: 22,
    title: "Men Shirt",
    price: 8500,
    category: "Fashion",
    image: "/src/assets/fashion4.jpg",
  },
  {
    id: 23,
    title: "Men Jacket",
    price: 15000,
    category: "Fashion",
    image: "/src/assets/fashion7.jpg",
  },
  {
    id: 24,
    title: "Scarf",
    price: 2000,
    category: "Fashion",
    image: "/src/assets/fashion5.jpg",
  },
  {
    id: 25,
    title: "Kaftan",
    price: 10500,
    category: "Fashion",
    image: "/src/assets/fashion6.jpg",
  },
  {
    id: 26,
    title: "Men Trouser",
    price: 3000,
    category: "Fashion",
    image: "/src/assets/fashion8.jpg",
  },
];




export default products;






// const [products, setProducts] = useState(() => {
//   const saved = localStorage.getItem("products");
//   return saved ? JSON.parse(saved) : [
//     { name: "Women Ring", category: "Accessories", price: "PKR 200", stock: 124 },
//     { name: "Necklace", category: "Jewelry", price: "PKR 500", stock: 60 },
//   ];
// });



// const [showForm, setShowForm] = useState(false);

// const [newProduct, setNewProduct] = useState({
//   name: "",
//   category: "",
//   price: "",
//   stock: ""
// });



// const handleAddProduct = () => {
//   if (!newProduct.name || !newProduct.category) return;

//   const updatedProducts = [...products, newProduct];

//   setProducts(updatedProducts);
//   localStorage.setItem("products", JSON.stringify(updatedProducts));

//   setNewProduct({ name: "", category: "", price: "", stock: "" });
//   setShowForm(false);
// };

// export default products;