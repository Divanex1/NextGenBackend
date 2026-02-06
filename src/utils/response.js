class ApiResponse {
  constructor(status, message, data = []) {
    (this.state = status), 
    (this.message = message), 
    (this.data = data);
  }
} 

module.exports=ApiResponse;
