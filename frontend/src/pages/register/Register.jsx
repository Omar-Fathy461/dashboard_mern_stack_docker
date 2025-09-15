import { useForm } from "react-hook-form";
import { useRegisterUserMutation } from "@store/services/api";
import { Link, useNavigate } from "react-router-dom";
// import toastMsg from "../utils/toastMsg";
import "./register.css";
import toastMsg from "@utils/toastMsg";
import { useDispatch } from "react-redux";
import { setCredentials } from "@store/slices/authSlice";

function Register() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [registerUser, { isLoading }] = useRegisterUserMutation();

    const navigate = useNavigate();
    const dispatch = useDispatch();


    const onSubmit = async (formData) => {
        try {
            const data = await registerUser(formData).unwrap();
            dispatch(setCredentials(data))
            toastMsg("Register successfully", "success");
            navigate("/dashboard");
        } catch (err) {
            console.error("Register failed:", err);
            toastMsg(err.data?.message || "Register failed", "error");
        }
    };

    return (
        <div className="register-model">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label>Name</label>
                    <input
                        {...register("name", { required: true })}
                        placeholder="Your name"
                    />
                    {errors.name && <span>Name is required</span>}
                </div>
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
                    Already have an account?{" "}
                    <Link to="/login" className="">
                        Login here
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
                        "Register"
                    )}
                </button>

            </form>
        </div>
    );
}

export default Register;
