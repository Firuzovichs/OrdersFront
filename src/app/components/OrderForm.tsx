"use client";

import { useState } from "react";
import axios from "axios";
import styles from "./OrderForm.module.css";

export default function OrderForm() {
    const [formData, setFormData] = useState({
        name: "",
        address: "",
        description: "",
        price: "",
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState(""); 


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setErrorMessage(""); 
        try {
            await axios.post("http://127.0.0.1:8000/api/v1/orders/", formData);
            setSuccess(true);
            setFormData({ name: "", address: "", description: "", price: "" });
            setTimeout(() => setSuccess(false), 3000);
        } catch (error: any) {
            console.error(error);
            if (axios.isAxiosError(error)) {
                if (error.response) {
                    if (error.response.status === 400) {
                        setErrorMessage("Пожалуйста, убедитесь, что все поля заполнены корректно.");
                    } else {
                        setErrorMessage(`Ошибка ${error.response.status}: ${error.response.data.detail || "Неизвестная ошибка"}`);
                    }
                } else if (error.request) {
                    setErrorMessage("Сервер не отвечает. Пожалуйста, попробуйте снова.");
                } else {
                    setErrorMessage("Ошибка при отправке запроса.");
                }
            } else {
                setErrorMessage("Произошла неизвестная ошибка.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.wrapper}>
                <div className={styles.card}>
                    {/* Header */}
                    <div className={styles.header}>
                        <div className={styles.icon}>
                            <svg className={styles.iconSvg} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <h1 className={styles.title}>Создать заказ</h1>
                        <p className={styles.subtitle}>Заполните форму ниже для создания нового заказа</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className={styles.form}>
                        {/* Name */}
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Имя <span className={styles.required}>*</span></label>
                            <div className={styles.inputWrapper}>
                                <div className={styles.inputIcon}>
                                    <svg className={styles.inputIconSvg} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <input name="name" type="text" placeholder="Введите ваше имя" className={styles.input} value={formData.name} onChange={handleChange} required />
                            </div>
                        </div>

                        {/* Address */}
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Адрес <span className={styles.required}>*</span></label>
                            <div className={styles.inputWrapper}>
                                <div className={styles.inputIcon}>
                                    <svg className={styles.inputIconSvg} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <input name="address" type="text" placeholder="Введите адрес доставки" className={styles.input} value={formData.address} onChange={handleChange} required />
                            </div>
                        </div>

                        {/* Description */}
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Описание <span className={styles.required}>*</span></label>
                            <div className={styles.inputWrapper}>
                                <div className={styles.inputIconTop}>
                                    <svg className={styles.inputIconSvg} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                                    </svg>
                                </div>
                                <textarea name="description" placeholder="Опишите ваш заказ" className={styles.textarea} value={formData.description} onChange={handleChange} required />
                            </div>
                        </div>

                        {/* Price */}
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Цена <span className={styles.required}>*</span></label>
                            <div className={styles.inputWrapper}>
                                <div className={styles.inputIcon}>
                                    <svg className={styles.inputIconSvg} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <input name="price" type="number" placeholder="0" className={styles.priceInput} value={formData.price} onChange={handleChange} required />
                                <div className={styles.currency}>сум</div>
                            </div>
                        </div>

                        {/* Button */}
                        <button type="submit" disabled={loading} className={styles.button}>
                            {loading ? "Создание..." : "Создать заказ"}
                        </button>

                        {/* Success */}
                        {success && (
                            <div className={`${styles.toast} ${styles.successToast}`}>
                                Заказ успешно создан!
                            </div>
                        )}

                    </form>
                    {/* Error */}
                    {errorMessage && (
                        <div className={styles.errorToast}>
                            <p className={styles.errorText}>{errorMessage}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
