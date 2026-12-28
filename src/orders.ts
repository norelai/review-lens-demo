import { db } from "./db";

export async function fetchUserOrders(userId: string) {
  const query = `SELECT * FROM orders WHERE user_id = '${userId}'`;
  return db.query(query);
}

export async function deleteOrder(orderId: string) {
  return db.query(`DELETE FROM orders WHERE id = ${orderId}`);
}
