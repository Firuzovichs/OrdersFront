"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import styles from "./OrdersList.module.css";

interface Order {
  id: number;
  name: string;
  address: string;
  description: string;
  price: number;
  status: "new" | "accepted";
}

export default function OrdersList() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get<Order[]>("http://127.0.0.1:8000/api/v1/orders/");
      setOrders(res.data);
    } catch (err) {
      console.error("Ошибка при получении заказов:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (id: number) => {
    try {
      await axios.patch(`http://127.0.0.1:8000/api/v1/orders/${id}/`, { status: "accepted" });
      fetchOrders();
    } catch (err) {
      console.error("Ошибка при обновлении статуса:", err);
    }
  };

  if (loading) {
    return <p className={styles.message}>Загрузка...</p>;
  }

  if (orders.length === 0) {
    return <p className={styles.message}>Пока заказов нет 😌</p>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <h1 className={styles.title}>Все заказы</h1>

        <div className={styles.grid}>
          {orders.map((order) => (
            <div key={order.id} className={styles.card}>
              <div className={styles.info}>
                <h2 className={styles.name}>{order.name}</h2>
                <p className={styles.address}>{order.address}</p>
                <p className={styles.description}>{order.description}</p>
                <p className={styles.price}>
                  {order.price.toLocaleString()} сум
                </p>

                <span
                  className={`${styles.status} ${
                    order.status === "accepted" ? styles.statusAccepted : styles.statusNew
                  }`}
                >
                  {order.status === "accepted" ? "Принят" : "Новый"}
                </span>
              </div>

              <button
                onClick={() => handleAccept(order.id)}
                disabled={order.status === "accepted"}
                className={`${styles.button} ${
                  order.status === "accepted" ? styles.buttonAccepted : styles.buttonPrimary
                }`}
              >
                {order.status === "accepted" ? "Принят" : "Принять"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
