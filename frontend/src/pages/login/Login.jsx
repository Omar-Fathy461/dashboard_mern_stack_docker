import { useForm } from 'react-hook-form';
import { useLoginUserMutation } from '@store/services/api';
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux';

// Style
import './login.css'
import { setCredentials } from '@store/slices/authSlice';
import toastMsg from '@utils/toastMsg';

function Login() {

    const { register, handleSubmit, formState: { errors } } = useForm();
    const [loginUser, { isLoading }] = useLoginUserMutation()
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const onSubmit = async (formData) => {
        try {
            const data = await loginUser(formData).unwrap();
            dispatch(setCredentials(data))
            console.log("data ====>", data)
            toastMsg("Loging Successful!", "success")
            navigate("/dashboard")
        } catch (err) {
            toastMsg(err.data?.message, "error")
            console.error("Login failed:", err);
        }
        console.log(formData)
    };


    return (
        <div className="">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        {...register("email", { required: true })}
                        placeholder="email"
                    />
                    {errors.email && <span>Email is required</span>}
                </div>
                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        {...register("password", { required: true })}
                        placeholder="password"
                    />
                    {errors.password && <span>Password is required</span>}
                </div>
                <p >
                    Don't have an account?{" "}
                    <Link to="/register" className="">
                        Sign up here
                    </Link>
                </p>
                <button
                    type="submit"
                    className="submit-btn "
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <span className="absolute left-4">
                                <span className="btn-loader"></span>
                            </span>
                        </>
                    ) : (
                        "Login"
                    )}
                </button>

            </form>
        </div>
    );
}

export default Login
