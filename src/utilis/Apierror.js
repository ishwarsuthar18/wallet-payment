class Apierror extends Error {
    constructor(
        statuscode,// is the code u send
        message="something went wrong",// is the message u send  
        errors=[],// made errord
        statck="",// is the function were error apears 
    ){
        super(message)
        this.statuscode=statuscode,
      //  this.data=data,
        this.message=message,
        this.success=false,// error hai to success to false hi hogi 
        this.errors=errors

        if(statck){
            this.statck=statck
        }else{Error.captureStackTrace(this,this.constructor)

        }
        
    }
     
}
// ab export kr dete hai 
export {Apierror}