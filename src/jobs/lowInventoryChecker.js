const cron = require('node-cron');
const Product = require('../models/product.model');
const sendEmail = require('../utils/sendEmail');
//'*/1 * * * *' //every minute
cron.schedule('0 * * * *', async () => { // runs every 1 hour 
    console.log('🔁 [CRON] Running low inventory check...');
  
    try {
      const threshold = 5;
      const lowStockItems = await Product.find({ quanity: { $lt: 5 } });
    
  
      if (lowStockItems.length > 0) {
        const list = lowStockItems.map(p => `<li>${p.name} (Qty: ${p.quanity})</li>`).join('');
  
        const result = await sendEmail({
          to: 'mohan.divanex@gmail.com',
          subject: '⚠️ Low Inventory Alert',
          html: `<h3>The following products are low in stock:</h3><ul>${list}</ul>`
        });
  
        if (result.success) {
          console.log('✅ Email sent:', result.messageId);
        } else {
          console.log('❌ Email failed:', result.error);
        }
      } else {
        console.log('✅ No low stock products found.');
      }
    } catch (err) {
        console.log(err )
      console.error('❌ Inventory check error:', err.message);
    }
  });