import thanksIcon from "../assets/images/icon-thank-you.svg";

function Success() {
    return (
        <div className="success step-content">
            <img src={thanksIcon} alt="checkmark icon"></img>
            <h1 className="success__title">Thank you!</h1>
            <p className="success__text">
                Thanks for confirming your subscription! We hope you have fun using our platform. If you ever need
                support, please feel free to email us at support@loremgaming.com.
            </p>
        </div>
    );
}

export default Success;
