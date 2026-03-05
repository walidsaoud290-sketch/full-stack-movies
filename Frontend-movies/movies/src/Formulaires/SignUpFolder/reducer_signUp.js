export const initialValue = {
    name:"",
    email:"",
    password:""
}

export const formReducer = (state,action)=>{
    switch (action.type) {
        case "name_value":
            return {
                ...state,name:action.payload
            }
        case "email_value":
            return {
                ...state,email:action.payload
            }
        case "password_value":
            return {
                ...state,password:action.payload
            }
        default:
            break;
    }
}