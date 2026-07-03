class ApiResponse{
    constructor(successcode,data,message="success"){
        this.successcode=successcode,
        this.data=data,
        this.message=message
    }
}
export {ApiResponse}
//will use in controllers
