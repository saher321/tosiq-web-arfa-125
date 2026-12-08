import React, { useState } from 'react'
import AuthLayout from '../../layouts/AuthLayout'
import { ActionButton, InputField } from '../../components/CompLibrary'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import axios from 'axios'
import { RESET_API } from '../../utils/server_apis.js'
import { useNavigate } from 'react-router'

const ResetPassword = () => {
    const [loading, setLoading] = useState(false)
    const { register, handleSubmit } = useForm()
    const navigate = useNavigate()

    const handleResetPassword = async (data) => {
        try {
            setLoading(true)
            const userObj = {
                email: localStorage.getItem("fEmail"),
                otp: data.otp, 
                newPassword: data.newPassword
            }
            const response = await axios.post(RESET_API, userObj)
            if (response.data.status == true) {
                toast.success(response.data.message)
                localStorage.removeItem("fEmail")
                navigate("/auth/login", { replace: true })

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
                    <h1 className='font-bold text-xl'>Reset password</h1>
                    <p className='text-[12px] text-gray-500'>Enter correct otp to reset password</p>
                </div>
                <div>
                    <form onSubmit={handleSubmit(handleResetPassword)}>
                        <div>
                            <label htmlFor="">OTP</label>
                            <InputField
                                {...register("otp")}
                                type='text'
                                hint="1 2 3 4 5 6 7 8"
                            />
                        </div>
                        <div>
                            <label htmlFor="">New password</label>
                            <InputField
                                {...register("newPassword")}
                                type='password'
                                hint="xxxxxx"
                            />
                        </div>
                        <div>
                            <ActionButton state={loading} text={"Reset password"} />
                        </div>
                    </form>
                </div>
            </div>
        </AuthLayout>
    )
}

export default ResetPassword