// in this file we will devlop what  asynchandler
// dekho har bari alg alg likhna pdta hai usko try catch me rakhna pdta hai isko solve krne ke liye hmne kya kiya 
// ki ek asyncHandler hi bna diya as isko boht bar use krna pdegae
const asyncHandler=(requestHandler)=>{
    return(req,res,next)=>{
        Promise.resolve(requestHandler(req,res,next))
        .catch((err)=>next(err))
    }
}
export {asyncHandler}
