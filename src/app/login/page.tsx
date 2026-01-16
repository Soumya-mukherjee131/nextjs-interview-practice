"use client";

import React from 'react'
import styles from "../../style/Login.module.css"

const Login = () => {
  return (
    <>
    <div className={styles.loginContainer}>Login page</div>
    <div>
    <fieldset>
    <form action="#" method="get">
      <label htmlFor="email">Enter your email
      <input type="text" id="email" />
      </label>
      <label htmlFor="password">Enter your password
        <input type="password" id="password" />
      </label>
    </form>
      </fieldset>
    </div>
    </>
  )
}

export default Login