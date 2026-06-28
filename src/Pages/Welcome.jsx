import "./Welcome.css";
import { useNavigate } from "react-router-dom";
import MobileLayout from "../Components/MobileLayout";

function Welcome() {
    const navigate = useNavigate();

    return (
        <MobileLayout>

            <div className="welcome-page">

                <h1 className="welcome-title">
                    Welcome to PopX
                </h1>

                <p className="welcome-text">
                    Lorem ipsum dolor sit amet,
                    <br />
                    consectetur adipiscing elit,
                </p>

                <button
                    className="create-btn"
                    onClick={() => navigate("/register")}
                >
                    Create Account
                </button>

                <button
                    className="login-btn"
                    onClick={() => navigate("/login")}
                >
                    Already Registered? Login
                </button>

            </div>

        </MobileLayout>
    );
}

export default Welcome;