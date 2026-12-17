const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

// 1. MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected!'))
  .catch(err => console.log('MongoDB Error:', err.message));

// 2. Order Schema
const Order = mongoose.model('Order', new mongoose.Schema({
  orderId: String,
  name: String,
  phone: String,
  mobile: String,
  email: String,
  address: String,
  items: [Object],
  total: Number,
  time: String,
  status: {
    type: String,
    default: 'Pending'
  },
  date: {
    type: Date,
    default: Date.now
  }
}));

// 3. Email Configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Admin email: separate ADMIN_EMAIL, or sender email if not provided
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;

// 4. Send Customer and Admin Emails
async function sendOrderEmails(order) {
  const itemsText = (order.items || [])
    .map(item =>
      `${item.qty} x ${item.name} - Rs. ${item.subtotal}`
    )
    .join('\n');

  const customerEmail = await transporter.sendMail({
    from: `"FOODUP" <${process.env.EMAIL_USER}>`,
    to: order.email,
    subject: 'Your FOODUP Order Has Been Received!',
    text: `Hello ${order.name || 'Customer'},

Thank you for ordering from FOODUP!

Your order has been received successfully.

Order ID: ${order.orderId || 'N/A'}
Name: ${order.name || ''}
Phone: ${order.phone || order.mobile || ''}
Address: ${order.address || ''}

ORDER DETAILS:
${itemsText}

Total Amount: Rs. ${order.total || 0}

We will contact you regarding your order.

Thank you,
FOODUP Team`
  });

  const adminEmail = await transporter.sendMail({
    from: `"FOODUP Orders" <${process.env.EMAIL_USER}>`,
    to: ADMIN_EMAIL,
    subject: `New FOODUP Order - ${order.orderId || 'Order'}`,
    text: `A new order has been placed on FOODUP!

CUSTOMER DETAILS:
Name: ${order.name || ''}
Phone: ${order.phone || order.mobile || ''}
Email: ${order.email || ''}
Address: ${order.address || ''}

ORDER DETAILS:
${itemsText}

Total Amount: Rs. ${order.total || 0}
Order ID: ${order.orderId || 'N/A'}
Order Time: ${order.time || ''}

Please check the order in your admin panel.`
  });

  return {
    customer: !!customerEmail.messageId,
    admin: !!adminEmail.messageId
  };
}

// 5. Place Order API
async function placeOrder(req, res) {
  try {
    const orderData = req.body;

    if (!orderData.name || !orderData.email ||
        !orderData.address || !Array.isArray(orderData.items) ||
        orderData.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide complete order details.'
      });
    }

    // Save order in MongoDB first
    const newOrder = new Order(orderData);
    await newOrder.save();

    console.log('Order saved in MongoDB!');

    // Send emails
    let emailStatus = {
      customer: false,
      admin: false
    };

    try {
      emailStatus = await sendOrderEmails(orderData);
      console.log('Customer and Admin emails sent!');
    } catch (emailError) {
      console.log('Email Error:', emailError.message);
    }

    return res.status(200).json({
      success: true,
      message: 'Order saved successfully!',
      emailStatus: emailStatus
    });

  } catch (error) {
    console.log('Order Error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Could not place order.',
      error: error.message
    });
  }
}

// 6. Order Routes
app.post('/api/orders', placeOrder);
app.post('/api/order', placeOrder);

// 7. Get All Orders for Admin
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ date: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// 8. Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('FOODUP Backend is running on port ' + PORT);
});