import React from 'react'
import styles from './CustomButton.module.css'
export default function CustomButton({ text, style, handler = () => {}, type = 'button', disabled = false }) {
  return (
    <button type={type} className={`${styles.customButton} ${style || ''}`} onClick={handler} disabled={disabled}>
      {text || 'Button'}
    </button>
  )
}
