import "./Account.css";
import MobileLayout from "../Components/MobileLayout";
import profile from "../assets/profile.jpg";
import { FaCamera } from "react-icons/fa";

function Account() {

    return (

        <MobileLayout>

            <div className="account-page">

                <div className="account-header">
                    Account Settings
                </div>

                <div className="account-body">

                    <div className="profile-section">

                        <div className="profile-image">

                            <img
                                src={profile}
                                alt="profile"
                            />

                            <div className="camera-icon">
    <FaCamera size={10} />
</div>

                        </div>

                        <div className="profile-info">

                            <h3>Marry Doe</h3>

                            <p>marry@example.com</p>

                        </div>

                    </div>

                    <p className="description">

                        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
                        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
                        Dolore Magna Aliquyam Erat, Sed Diam.

                    </p>

                    <div className="divider"></div>

                </div>

            </div>

        </MobileLayout>

    );

}

export default Account;