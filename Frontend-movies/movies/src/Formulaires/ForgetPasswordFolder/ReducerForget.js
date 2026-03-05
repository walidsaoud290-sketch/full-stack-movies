export const initialValues = {
    email:"",
    code:"",
    password:"",
    confirm_password:""
}

export const formReducer = (state,action)=>{
    switch (action.type) {
        case "email_value":
            return {
                ...state,email:action.payload
            }
        case "code_value":
            return {
                ...state,code:action.payload
            }
        case "password_value":
            return {
                ...state,password:action.payload
            }
        case "confirm_password_value":
            return {
                ...state,confirm_password:action.payload
            }
        default:
            break;
    }
}