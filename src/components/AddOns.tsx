function AddOns() {
    return (
        <div className="add-ons step-content">
            <h1 className="add-ons__title">Pick add-ons</h1>
            <p className="add-ons__text">Add-ons help enhance your gaming experience.</p>
            <div className="add-ons__option-1">
                <input type="checkbox" />
                <div className="option-1__details">
                    <h4>Online service</h4>
                    <p>Access to multiplayer games</p>
                </div>
                <p className="option-1__cost">+$1/mo</p>
            </div>
            <div className="add-ons__option-2">
                <input type="checkbox" />
                <div className="option-2__details">
                    <h4>Larger storage</h4>
                    <p>Extra 1TB of cloud save</p>
                </div>
                <p className="option-2__cost">+$2/mo</p>
            </div>
            <div className="add-ons__option-3">
                <input type="checkbox" />
                <div className="option-3__details">
                    <h4>Customizable profile</h4>
                    <p>Custom theme on your profile</p>
                </div>
                <p className="option-3__cost">+$2/mo</p>
            </div>
        </div>
    );
}

export default AddOns;
