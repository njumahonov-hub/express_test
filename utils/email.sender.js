const nodemailer = require("nodemailer")

const sentmessage = async (email, code) => {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth:{
            user:"njumahonov@gmail.com",
            pass: "rpeo loob eids rgvo"
        }
      })


      return await transporter.sendMail({
        from: "njumahonov@gmail.com",
        to: email,
        subject:"Lesson verfication code",
        text: "bu kod tasdiqlash uchun",
        html: `<h2 style="color:red;">${code}</h2>`
      })
    } catch (error){
        res.status(500).json({
            message: error.message
        })
    }
}

module.exports = sentmessage