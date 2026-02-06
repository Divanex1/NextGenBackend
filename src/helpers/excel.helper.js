const XLSX = require("xlsx");
const Product = require("../models/product.model");
const fs = require("fs");

const importProductsFromExcel = async (filePath,vendor_id) => {
  const workbook = XLSX.readFile(filePath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = XLSX.utils.sheet_to_json(sheet);

  for (let row of data) {
    const compatibility = row.compatibility ? JSON.parse(row.compatibility) : [];

    await Product.create({
      vendor_id: vendor_id,
      name: row.name || "",
      category: row.category || "",
      brand: row.brand || "",
      price: Number(row.price) || 0,
      discount_price: Number(row.discount_price) || 0,
      part_number: row.part_number || "",
      quanity: row.quanity || "",
      status: row.status === "true" || row.status === true,
      short_description: row.short_description || "",
      description: row.description || "",
      features: row.features || "",
      additional_details: row.additional_details || "",
      product_image: row.product_image ? row.product_image.split(",") : [],
      topSelling: row.topSelling === "true" || row.topSelling === true,
      recommended: row.recommended === "true" || row.recommended === true,
      compatibility: compatibility,
    });
  }

  // Optional: delete the temp file
  fs.unlinkSync(filePath);
};

const exportProductsToExcel = async (filePath,vendor_id) => {
   
    const products = await Product.find({"vendor_id":vendor_id}).lean();
  const data = products.map((product) => ({
    //_id: product._id.toString(), // Ensure _id is exported as string
    name: product.name || "",
    category: product.category || "",
    brand: product.brand || "",
    price: product.price || 0,
    discount_price: product.discount_price || 0,
    part_number: product.part_number || "",
    quanity: product.quanity || "",
    status: product.status || false,
    short_description: product.short_description || "",
    description: product.description || "",
    features: product.features || "",
    additional_details: product.additional_details || "",
    product_image: product.product_image ? product.product_image.join(",") : "",
    topSelling: product.topSelling || false,
    recommended: product.recommended || false,
    compatibility: JSON.stringify(product.compatibility || []),
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Products");

  XLSX.writeFile(workbook, filePath);
};

module.exports = {
  importProductsFromExcel,
  exportProductsToExcel,
};
