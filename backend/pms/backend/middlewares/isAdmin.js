import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import User from '../modules/users/user.model.js'

dotenv.config()

export const isAdmin = async (req, res, next) => {
    try {
        const token = req.headers.authorization.split(" ")[1]
        if (!token) {
            return res.send({
                status: false,
                message: "Token is mismatched!"
            })
        }

        let decoded = jwt.verify(token, process.env.SECRET_KEY);
        
        const user = await User.findById({_id: decoded.id})
        if (!user) {
            return res.send({
                status: false,
                message: "User not found"
            })
        }

        if (user.isAdmin == false) {
            return res.send({
                status: false,
                message: "Access denied, contact with admin!"
            })
        }

        req.user = user
        next()

    } catch (error) {
        return res.send({
            status: false,
            message: "Something went wrong!"
        })
    }
}