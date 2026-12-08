import React, { useState } from 'react'
import AuthLayout from '../../layouts/AuthLayout'
import { ActionButton, Divider, InputField } from '../../components/CompLibrary'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import axios from 'axios'
import { FORGOT_API } from '../../utils/server_apis.js'
import { Link, useNavigate } from 'react-router'

const ForgotPassword = () => {
    const [loading, setLoading] = useState(false)
    const { register, handleSubmit } = useForm()
    const navigate = useNavigate()

    const handleForgotPassword = async (data) => {
        try {
            setLoading(true)
            const response = await axios.post(FORGOT_API, data)
            if (response.data.status == true) {
                localStorage.setItem("fEmail", data.email)
                toast.success(response.data.message)
                navigate("/auth/reset-password", { replace: true })
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            toast.error("Internal server error!")
            console.log(error)
        } finally {
            setLoading(false)
        }
    }
    return (
        <AuthLayout>
            <div>
                <div>
                    <h1 className='font-bold text-xl'>Forgot password</h1>
                    <p className='text-[12px] text-gray-500'>By entering email you will get OTP</p>
                </div>
                <div>
                    <form onSubmit={handleSubmit(handleForgotPassword)}>
                        <div>
                            <label htmlFor="">Email</label>
                            <InputField
                                {...register("email")}
                                type='email'
                                hint="john@gmail.com"
                            />
                        </div>
                        <div>
                            <ActionButton state={loading} text={"Send OTP"} />
                        </div>
                    </form>
                    <Divider />
                    <div className='my-5'>
                        Don't have an account? <Link className='text-blue-700 hover:underline' to={'/auth/register'}>Create account</Link>
                    </div>
                </div>
            </div>
        </AuthLayout>
    )
}

export default ForgotPassword