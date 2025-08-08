import React from 'react'
import Back from '../assets/img/accout/button_back.svg'
import Right from '../assets/img/accout/button_right.svg'
import Con from '../assets/img/accout/icon_contact.svg'
import Sour from '../assets/img/accout/icon_source.svg'
import Bank from '../assets/img/accout/icon_bank.svg'
import Doc from '../assets/img/accout/icon_document.svg'
import Setting from '../assets/img/accout/icon_setting.svg'
import Exam from '../assets/img/accout/img_profile.png'
import { useNavigate } from 'react-router-dom'

const Profile = () => {
    const navigate = useNavigate();

    const onBack = () => {
        navigate(-1);
    }

    return (
        <div className='Profile_wrap container'>
            <div className="header">
                <button onClick={() => { onBack() }}><img src={Back} alt="" /></button>
            </div>
            <div className="main">
                <div className="top">
                    <h1>Profile</h1>
                    <div>
                        <img src={Exam} alt="" />
                    </div>
                    <h2>Jonas Macroni</h2>
                    <p>Expert</p>
                </div>
                <div className="bottom">
                    <div>
                        <div>
                            <img src={Con} alt="" />
                            <p>Contact Info</p>
                        </div>
                        <button><img src={Right} alt="" /></button>
                    </div>
                    <div>
                        <div>
                            <img src={Sour} alt="" />
                            <p>Source of Funding Info</p>
                        </div>
                        <button><img src={Right} alt="" /></button>
                    </div>
                    <div>
                        <div>
                            <img src={Bank} alt="" />
                            <p>Bank Account Info</p>

                        </div>
                        <button><img src={Right} alt="" /></button>
                    </div>
                    <div>
                        <div>
                            <img src={Doc} alt="" />
                            <p>Document Info</p>
                        </div>
                        <button><img src={Right} alt="" /></button>
                    </div>
                    <div>
                        <div>
                            <img src={Setting} alt="" />
                            <p>Settings</p>
                        </div>
                        <button><img src={Right} alt="" /></button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile