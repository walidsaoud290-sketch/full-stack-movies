import axios from 'axios'
export const usePostFetch = async (path, data) => {
    const token = localStorage.getItem("token");

    const headers = {
        Accept: "application/json",
        "Content-Type": "application/json",
    };

    if (token) {
        headers.Authorization = "Bearer " + token;
    }

    const api = await axios.post(
        "http://localhost:8000/api" + path,
        data,
        { headers }
    );

    return api;
};

export const useGetFetchUsers = async()=>{

    const api = await axios.get(
        "http://localhost:8000/api/users",
        {
            headers:{
                Authorization:"Bearer "+localStorage.getItem("token"),
                Accept:"application/json",
                "Content-Type":"application/json",
            }
        }
    )
    return api.data;
}

export const useDeleteFetch = async(id)=>{

    const api = await axios.delete(
        "http://localhost:8000/api/movie/"+id,
        
        {headers :{
            Authorization:"Bearer "+localStorage.getItem("token"),
            Accept:"application/json",
            "Content-Type":"application/json",
        },
    },
        
    )
    return api;
}

export const useGetFetch = async()=>{

        const api = await axios.get(
            "http://localhost:8000/api/movie",
            {headers :{
            Authorization:"Bearer "+localStorage.getItem("token"),
            Accept:"application/json",
            "Content-Type":"application/json",
        },
    },
        )
        return api.data;
}