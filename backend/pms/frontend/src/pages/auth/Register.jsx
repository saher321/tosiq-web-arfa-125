import React, { useState } from 'react'
import AuthLayout from '../../layouts/AuthLayout'
import { ActionButton, Divider, InputField } from '../../components/CompLibrary'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import axios from 'axios'
import { REGISTER_API } from '../../utils/server_apis.js'
import { Link } from 'react-router'

const Register = () => {
    const [loading, setLoading] = useState(false)
    const { register, handleSubmit } = useForm()

    const handleRegisterUser = async (data) => {
        try {
            setLoading(true)
            const response = await axios.post(REGISTER_API, data)
            if (response.data.status == true) {
                toast.success(response.data.message)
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
                <h1 className='font-bold text-xl'>Register</h1>
                <p className='text-[12px] text-gray-500'>Create an account to explore options</p>
            </div>
            <div>
                <form onSubmit={handleSubmit(handleRegisterUser)}>
                    <div>
                        <label htmlFor="">Full name</label>
                        <InputField
                        { ...register("fullName") }
                        hint="e.g: John Carlos"
                        />
                    </div>
                    <div>
                        <label htmlFor="">Email</label>
                        <InputField
                        { ...register("email") }
                        type='email'
                        hint="john@gmail.com"
                        />
                    </div>
                    <div>
                        <label htmlFor="">Password</label>
                        <InputField
                        { ...register("password") }
                        type='password'
                        hint="xxxxxx"
                        />
                    </div>
                    <div>
                        <ActionButton state={loading} text={"Register"} />
                    </div>
                </form>
                <Divider />
                <div className='my-5'>
                    Already have an account? <Link className='text-blue-700 hover:underline' to={'/auth/login'}>Login</Link>
                </div>
            </div>
        </div>
        </AuthLayout>
    )
}

export default Register
