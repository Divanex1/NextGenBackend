admin apis

1. admin-login
2. user-create
3. user-list
4. user-view
5. user-update
6. user-delete

7. brand-add
8. brand-view
9. brand-update
10. brand-list
11. brand-delete

12. category-add
13. category-view
14. category-update
15. category-list
16. category-status
17. category-delete

today-update
18. blog-status
19. blog-add
20. blog-view
21. blog-update
22. blog-list
23. blog-delete

24. banner-add
25. banner-view
26. banner-update
27. banner-list
28. banner-status
29. banner-delete

30. vehicletypeList
31. bike-add
32. bike-view
33. bike-update
34. bike-list
35. bike-status
36. bike-delete

37. product-add
38. product-view
39. product-update
40. product-list
41. product-status
42. product-delete
43. product-img-delete

44. vendor-add
45. vendor-view
46. vendor-update
47. vendor-list
48. vendor-active
49. vendor-delete

50. staff-add
52. staff-view
53. staff-update
54. staff-list
55. staff-delete

56. permission-add
57. permission-list
58. permission-update
59. permission-view
60. permission-delete

61. vendor product add
62. vendor product update
63. vendor product list
64. vendor product delete
65. vendor product view
 
66. vendor profile view
66. vendor profile update 


today update
    
staff-add
staff-view
staff-update
staff-list
staff-delete

permission-add
permission-list
permission-update
permission-view
permission-delete

vendor product add
vendor product update
vendor product list
vendor product delete
vendor product view
 
user address add
user address update
user address list
user address delete
user address view

add wishlist 
user-wishlist 

cart-add
cart-quanity-add
cart-quanity-remove
user-cart-list
cart-item-delete
 
tomorrow
vendor profile view
vendor profile update 















web api
1. register
2. ressend-otp
3. otp-verify
4. profile-view
5. profile-update

6. user address add
7. user address update
8. user address list
9. user address delete
10. user address view

11. add wishlist 
12. user-wishlist 
 
13. cart-add
14. cart-quanity-add
15. cart-quanity-remove
16. user-cart-list
17. cart-item-delete


















today update
blog-add
blog-view
blog-update
blog-list
blog-delete

banner-add
banner-view
banner-update
banner-list
banner-status
banner-delete

vehicletypeList
bike-add
bike-view
bike-update
bike-list
bike-status
bike-delete

 
product-add
product-view
product-update
product-list
product-status
product-delete
product-img-delete

vendor-add
vendor-view
vendor-update
vendor-list
vendor-active
vendor-delete
  
add-user
user-update
login-register
profile-update


<!-- model -->

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor", required: true },
    name: { type: String, required: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    stock: { type: Number, default: 0 },
    images: [{ type: String }], // Array of image URLs
    isAvailable: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Product", productSchema);

const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    products: [
        {
            product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
            quantity: { type: Number, required: true },
            price: { type: Number, required: true }
        }
    ],
    totalAmount: { type: Number, required: true },
    status: {
        type: String,
        enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
        default: "Pending"
    },
    paymentMethod: { type: String, enum: ["COD", "Online"], required: true },
    paymentStatus: { type: String, enum: ["Pending", "Paid", "Failed"], default: "Pending" },
    address: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", orderSchema);

वफायें तो मुझसे बहुत तुमने की है मगर इस जहान में हसीन और भी है 
कसम मेरी खाकर इतना बता दो किसी और से दिल लगा तो ना लोग 
धीरे धीरे चोरी चोरी चुपके चुपके आके मिल टूट ना जाए प्यार भरा ये दिल
