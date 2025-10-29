// Roles
export const Role = {
  FARMER: 'FARMER',
  BUYER: 'BUYER',
  ADMIN: 'ADMIN',
};

// Order status
export const OrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
};

// Product categories
export const CategoryList = {
  VEGETABLE: 'VEGETABLE',
  FRUITS: 'FRUITS',
};

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} username
 * @property {string} email
 * @property {string} [phone]
 * @property {'FARMER'|'BUYER'|'ADMIN'} role
 */

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} name
 * @property {string} image
 * @property {string} [description]
 * @property {number} price
 * @property {number} stock
 * @property {string} farmerId
 * @property {'VEGETABLE'|'FRUITS'} category
 */

/**
 * @typedef {Object} OrderItem
 * @property {string} id
 * @property {string} orderId
 * @property {string} productId
 * @property {number} quantity
 * @property {number} price
 * @property {Product} [product]
 */

/**
 * @typedef {Object} Order
 * @property {string} id
 * @property {string} buyerId
 * @property {number} total
 * @property {'PENDING'|'CONFIRMED'|'SHIPPED'|'DELIVERED'|'CANCELLED'} status
 * @property {string} createdAt
 * @property {OrderItem[]} items
 */

// 🚨 Default export (dummy)
export default function TypesHelper() {
  return null;
}
