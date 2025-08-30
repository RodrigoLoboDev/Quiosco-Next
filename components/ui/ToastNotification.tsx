"use client"
import { ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css"

const ToastNotification = () => {
    return (
        <ToastContainer
            pauseOnHover={false}
            pauseOnFocusLoss={false}
        />
    )
}

export default ToastNotification