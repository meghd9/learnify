import React, { useState } from "react";
import axios from "axios";
import "./style.css";
import Button from "../../components/Button/Button";
import { useNavigate } from "react-router-dom";
import config from "../../config/Apiconfig";
import PersonAddAltRoundedIcon from "@mui/icons-material/PersonAddAltRounded";

const Register = () => {
    const [name, setName] = useState("");
    const [username, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [age, setAge] = useState("");
    const [formError, setFormError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError("");

        if (password !== confirmPassword) {
            setFormError("Passwords do not match.");
            return;
        }

        setIsSubmitting(true);

        const user = {
            name: name.trim(),
            username: username.trim(),
            password,
            phone: phone.trim(),
            age: Number(age),
        };

        try {
            const response = await axios.post(`${config.baseURL}`, user);

            if (response.data?.success) {
                setName("");
                setUserName("");
                setPassword("");
                setConfirmPassword("");
                setPhone("");
                setAge("");
                navigate("/login");
            }
        } catch (error) {
            setFormError(error.response?.data?.message || "Unable to register. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="register-page">
            <aside className="register-side">
                <h1>Create your course workspace.</h1>
                <p>Set up an account to save goals, module progress, quiz results, and certificate eligibility.</p>
            </aside>
            <div className="register-container">
                <h2>Register</h2>
                <p className="auth-intro">Add your details to start the guided ML path.</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={username}
                            onChange={(e) => setUserName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group-row">
                        <div className="form-group half-width">
                            <label>Phone</label>
                            <input
                                type="text"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group half-width">
                            <label>Age</label>
                            <input
                                type="number"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>
                    {formError && <p className="form-message form-message-error">{formError}</p>}
                    <Button
                        type="submit"
                        text={isSubmitting ? "Creating account..." : "Register"}
                        disabled={isSubmitting}
                        icon={PersonAddAltRoundedIcon}
                    />
                </form>
            </div>
        </div>
    );
};

export default Register;
