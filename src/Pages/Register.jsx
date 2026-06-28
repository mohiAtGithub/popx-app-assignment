import "./Register.css";
import MobileLayout from "../Components/MobileLayout";
import { useNavigate } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    return (
        <MobileLayout>

            <div className="register-page">

                <h1 className="register-title">
                    Create your <br/>
                    PopX account
                </h1>

                <div className="register-form">

                    <div className="input-group">
                        <label>Full Name*</label>
                        <input placeholder="Marry Doe"/>
                    </div>

                    <div className="input-group">
                        <label>Phone number*</label>
                        <input placeholder="9876543210"/>
                    </div>

                    <div className="input-group">
                        <label>Email address*</label>
                        <input placeholder="marry@example.com"/>
                    </div>

                    <div className="input-group">
                        <label>Password*</label>
                        <input type="password" placeholder="********"/>
                    </div>

                    <div className="input-group">
                        <label>Company name</label>
                        <input placeholder="PopX"/>
                    </div>

                    <p className="agency-label">
                        Are you an Agency?*
                    </p>

                    <div className="radio-group">

                        <label>
                            <input
                                type="radio"
                                name="agency"
                                defaultChecked
                            />
                            Yes
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="agency"
                            />
                            No
                        </label>

                    </div>

                    <button
                        className="register-btn"
                        onClick={() => navigate("/account")}
                    >
                        Create Account
                    </button>

                </div>

            </div>

        </MobileLayout>
    );
}

export default Register;