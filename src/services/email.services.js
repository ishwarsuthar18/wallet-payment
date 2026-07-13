import nodemailer from 'nodemailer';
//helper function to send email with nodemailer,transporter is created using gmail service and oauth2 authentication
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth:{
        type: 'OAuth2',
        user: process.env.EMAIL_USER,
        clientId: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
        refreshToken: process.env.REFRESH_TOKEN
    }});

//verify transporter connection
// ye apne aap verify kr deta hai ki shi hai ki nhi 
transporter.verify((error,success)=>{
    if(error){
        console.log("ERROR WHILE CONNECTING TO EMAIL SERVER",error)
    }else{
        console.log("EMAIL SERVER CONNECTED SUCCESSFULLY")
    }
    
});

//function to send email 
const sendemail=async(to,subject,text,html)=>{
    try{
        const info=await transporter.sendMail({
            from:`wallet-payment <${process.env.EMAIL_USER}>`,
            to,
            subject,
            text,
            html,
        });
        // ye thik se dekh lena hr bar yw hi aayega 
        console.log("MESSAGE SENT SUCCESSFULLY");
        console.log("MESSAGE ID:",info.messageId);
        console.log("PREVIEW URL:",nodemailer.getTestMessageUrl(info));
    }catch(error){
        console.log("ERROR WHILE SENDING EMAIL",error);
    }    
};


async function sendregistrationemail(username,email){
    console.log("SENDING REGISTRATION EMAIL TO:", email);
    const subject="WELCOME TO WALLET PAYMENT";
    const text=`Hi ${username},\n\nThank you for registering with us. We are excited to have you on board!\n\nBest regards,\nWallet Payment Team`;
    const html=`<p>Hi ${username},</p><p>Thank you for registering with us. We are excited to have you on board!</p><p>Best regards,<br>Wallet Payment Team</p>`;
    await sendemail(email, subject, text, html);
}

const sendtransectionemail=async(useremail,name,ammount,toaccount)=>{
    console.log("sending transaction email😀")
    const subject ="Money Trasfer successful";
    const text=`hi ${name}  money trasfer successful 
         details----
         ammount:${ammount};
         to :${toaccount},
          regards`
    const html=`<p> hi ${name},</p> <p>Money transfer successful</p>`;
    await sendemail(useremail,subject,text,html);

}

export{
    sendregistrationemail,
    sendtransectionemail,
};