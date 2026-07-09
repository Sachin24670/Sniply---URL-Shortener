import jwt from "jsonwebtoken"

export const genearteToken = (userID, res)=>{
    const token = jwt.sign({userID},process.env.JWT_SECRET,{
        expiresIn:"7d"
    })

    res.cookie("token",token,{
        maxAge:7*1000*24*60*60,
        httpOnly: true,
        secure:process.env.NODE_ENV!="DEVELOPMENT",
        sameSite:"None"
    })

    return token
}