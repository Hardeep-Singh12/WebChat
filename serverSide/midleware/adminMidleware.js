let adminMidleware= (req,res,next)=>{

  if (req.userInfo.role!=="admin") {
    console.log("only admin can vist");
        res.status(400).json({
      message: "the user is not decoded"
    })
   next()
    
  }
}
module.exports=adminMidleware