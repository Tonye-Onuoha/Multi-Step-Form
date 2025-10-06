function PersonalInfo() {
    return (
        <div className="personal-info step-content">
            <form className="form">
                <h1 className="form__title">Personal Info</h1>
                <p className="form__text">Please provide your name, email address, and phone number.</p>
                <label htmlFor="name">Name</label>
                <br></br>
                <input id="name" placeholder="e.g Stephen King" />
                <br></br>
                <br></br>
                <label htmlFor="email">Email Address</label>
                <br></br>
                <input type="email" id="email" placeholder="e.g stephenking@lorem.com" />
                <br></br>
                <br></br>
                <label htmlFor="phone-number">Phone Number</label>
                <br></br>
                <input type="tel" id="phone-number" placeholder="e.g +1 234 567 890" />
            </form>
        </div>
    );
}

export default PersonalInfo;
