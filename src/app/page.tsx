"use client";

import styles from "./Home.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Панель заказов</h1>
        <p className={styles.subtitle}>Выберите действие ниже</p>

        <div className={styles.buttons}>
          <Link href="/create" className={`${styles.button} ${styles.primary}`}>
            Создать заказ
          </Link>
          <Link href="/orders" className={`${styles.button} ${styles.secondary}`}>
            Все заказы
          </Link>
        </div>
      </div>
    </div>
  );
}
