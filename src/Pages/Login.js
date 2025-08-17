// src/Pages/Login.jsx
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log("Form Submitted:", data);
    reset();
    navigate("/insights/overview"); // Change if needed
  };

  return (
    <div className="auth-container">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="auth-box"
      >
        <h2 className="auth-title">{isLogin ? "Admin Login" : "Admin Signup"}</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          {!isLogin && (
            <>
              <input
                type="text"
                placeholder="Company Name"
                {...register("company")}
                className="auth-input"
              />
              <input
                type="text"
                placeholder="Industry"
                {...register("industry")}
                className="auth-input"
              />
              <input
                type="file"
                {...register("employeeExcel")}
                className="auth-file"
              />
            </>
          )}
          <input
            type="email"
            placeholder="Email"
            {...register("email")}
            className="auth-input"
          />
          <input
            type="password"
            placeholder="Password"
            {...register("password")}
            className="auth-input"
          />
          <button type="submit" className="auth-button">
            {isLogin ? "Login" : "Signup"}
          </button>
        </form>
        <p className="auth-toggle">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span onClick={() => setIsLogin(!isLogin)} className="auth-link">
            {isLogin ? "Signup" : "Login"}
          </span>
        </p>
      </motion.div>
    </div>
  );
}
