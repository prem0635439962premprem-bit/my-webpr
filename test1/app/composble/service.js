import axios from "axios"
import { useRouter } from "vue-router" 

export const service = () => {
    const router = useRouter() 

    const register = async (u, d, p, e, a) => {
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', {
                user_id: u,
                username: d,
                password: p,
                email: e,
                address: a
            })
            alert(res.data.message)
            console.log(res)
            if(res.data.Authorization){
                router.push('/user')
            }
        } catch (error) {
            console.error(error.response?.data?.message)
        }
    };

    const login = async (d, p) => {
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', {
                username: d,
                password: p,
            });
          alert(res.data.message)
            console.log(res)
            if(res.data.Authorization){
                router.push('/user')   
            }
            console.log(res)
        } catch (error) {
            console.error(error.response?.data?.message || error.message)
        }
    };

    return {
        register,
        login,
    };
}