import { useState } from "react";
import type { ChangeEvent } from "react";

type FormProp = {
    form: {
        name: { value: string; errorMessage:string };
        email: { value: string; errorMessage:string };
        phoneNumber: { value: string; errorMessage:string };
    };
    onUpdateForm: (key: string, value: string) => void;
};

function PersonalInfo(props: FormProp) {
    const [name, setName] = useState(props.form.name.value);
    const [email, setEmail] = useState(props.form.email.value);
    const [phoneNumber, setPhoneNumber] = useState(
        props.form.phoneNumber.value,
    );

    const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
        setName(e.currentTarget.value);
        props.onUpdateForm("name", e.currentTarget.value);
    };

    const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
        setEmail(e.currentTarget.value);
        props.onUpdateForm("email", e.currentTarget.value);
    };

    const handlePhoneNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
        setPhoneNumber(e.currentTarget.value);
        props.onUpdateForm("phoneNumber", e.currentTarget.value);
    };

    return (
        <>
            <div className="personal-info__mobile step-content">
                <form className="form">
                    <h1 className="form__title">Personal Info</h1>
                    <p className="form__text">
                        Please provide your name, email address, and phone number.
                    </p>
                    <label htmlFor="name">Name</label>
                    <br></br>
                    <input
                        value={name}
                        className={props.form.name.errorMessage && "input-error"}
                        onChange={handleNameChange}
                        id="name"
                        placeholder="e.g Stephen King"
                    />
                    {props.form.name.errorMessage && <p className="error-text">{props.form.name.errorMessage}</p>}
                    <br></br>
                    <br></br>
                    <label htmlFor="email">Email Address</label>
                    <br></br>
                    <input
                        value={email}
                        className={props.form.email.errorMessage && "input-error"}
                        onChange={handleEmailChange}
                        type="email"
                        id="email"
                        placeholder="e.g stephenking@lorem.com"
                    />
                    {props.form.email.errorMessage && <p className="error-text">{props.form.email.errorMessage}</p>}
                    <br></br>
                    <br></br>
                    <label htmlFor="phone-number">Phone Number</label>
                    <br></br>
                    <input
                        value={phoneNumber}
                        className={props.form.phoneNumber.errorMessage && "input-error"}
                        onChange={handlePhoneNumberChange}
                        type="tel"
                        id="phone-number"
                        placeholder="e.g +1 234 567 890"
                    />
                    {props.form.phoneNumber.errorMessage && <p className="error-text">{props.form.phoneNumber.errorMessage}</p>}
                </form>
            </div>
            <div className="personal-info__desktop">
                <form className="form">
                    <h1 className="form__title">Personal Info</h1>
                    <p className="form__text">
                        Please provide your name, email address, and phone number.
                    </p>
                    <div className="label-wrapper">
                        <label htmlFor="name">Name</label>
                        {props.form.name.errorMessage && <span className="error-text">{props.form.name.errorMessage}</span>}
                    </div>
                    <input
                        value={name}
                        className={props.form.name.errorMessage && "input-error"}
                        onChange={handleNameChange}
                        id="name"
                        placeholder="e.g Stephen King"
                    />
                    <br></br>
                    <br></br>
                    <div className="label-wrapper">
                        <label htmlFor="email">Email Address</label>
                        {props.form.email.errorMessage && <span className="error-text">{props.form.email.errorMessage}</span>}
                    </div>
                    <input
                        value={email}
                        className={props.form.email.errorMessage && "input-error"}
                        onChange={handleEmailChange}
                        type="email"
                        id="email"
                        placeholder="e.g stephenking@lorem.com"
                    />
                    <br></br>
                    <br></br>
                    <div className="label-wrapper">
                        <label htmlFor="phone-number">Phone Number</label>
                        {props.form.phoneNumber.errorMessage && <span className="error-text">{props.form.phoneNumber.errorMessage}</span>}
                    </div>
                    <input
                        value={phoneNumber}
                        className={props.form.phoneNumber.errorMessage && "input-error"}
                        onChange={handlePhoneNumberChange}
                        type="tel"
                        id="phone-number"
                        placeholder="e.g +1 234 567 890"
                    />
                </form>
            </div>
        </>

    );
}

export default PersonalInfo;
