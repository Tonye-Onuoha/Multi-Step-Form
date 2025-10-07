function Confirmation() {
    return (
        <div className="confirmation step-content">
            <h1 className="confirmation__title">Finishing up</h1>
            <p className="confirmation__text">Double-check everything looks OK before confirming.</p>
            <div className="confirmation__details">
                <div className="confirmation__selected-plan">
                    <div className="selected-plan__type">
                        <h4>Arcade (Monthly)</h4>
                        <p>
                            <u>Change</u>
                        </p>
                    </div>
                    <p>$90/yr</p>
                </div>
                <div className="confirmation__add-ons">
                    <p>Online service</p>
                    <p>+$10/yr</p>
                </div>
                <div className="confirmation__add-ons">
                    <p>Local storage</p>
                    <p>+$20/yr</p>
                </div>
            </div>
            <div className="confirmation__total">
                <p>Total (per year)</p>
                <p>$120/yr</p>
            </div>
        </div>
    );
}

export default Confirmation;
