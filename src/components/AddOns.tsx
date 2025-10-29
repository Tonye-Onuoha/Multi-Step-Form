import type { ChangeEvent } from "react";

type AddOnsProps = {
    selectedAddOns: string[];
    selectedPlan: string;
    isChecked: boolean;
    onSelectAddOn: (addOn: string) => void;
    onRemoveAddOn: (addOn: string) => void;
};

function AddOns(props: AddOnsProps) {
    const period = props.isChecked ? "Yearly" : "Monthly";
    const selectedSet = new Set(props.selectedAddOns);

    const handleAddOn = (
        addOn: string,
        event: ChangeEvent<HTMLInputElement>,
    ) => {
        if (event.target.checked) {
            props.onSelectAddOn(addOn);
        } else {
            props.onRemoveAddOn(addOn);
        }
    };

    return (
        <div className="add-ons step-content">
            <h1 className="add-ons__title">Pick add-ons</h1>
            <p className="add-ons__text">
                Add-ons help enhance your gaming experience.
            </p>
            <div
                className={
                    selectedSet.has("Online service")
                        ? "add-ons__option-1 selected-addon"
                        : "add-ons__option-1"
                }
            >
                <input
                    type="checkbox"
                    checked={selectedSet.has("Online service")}
                    onChange={handleAddOn.bind(null, "Online service")}
                />
                <div className="option-1__details">
                    <h4>Online service</h4>
                    <p>Access to multiplayer games</p>
                </div>
                <p className="option-1__cost">
                    {period === "Monthly" ? "+$1/mo" : "+$10/yr"}{" "}
                </p>
            </div>
            <div
                className={
                    selectedSet.has("Larger storage")
                        ? "add-ons__option-2 selected-addon"
                        : "add-ons__option-2"
                }
            >
                <input
                    type="checkbox"
                    checked={selectedSet.has("Larger storage")}
                    onChange={handleAddOn.bind(null, "Larger storage")}
                />
                <div className="option-2__details">
                    <h4>Larger storage</h4>
                    <p>Extra 1TB of cloud save</p>
                </div>
                <p className="option-2__cost">
                    {period === "Monthly" ? "+$2/mo" : "+$20/yr"}
                </p>
            </div>
            <div
                className={
                    selectedSet.has("Customizable profile")
                        ? "add-ons__option-3 selected-addon"
                        : "add-ons__option-3"
                }
            >
                <input
                    type="checkbox"
                    checked={selectedSet.has("Customizable profile")}
                    onChange={handleAddOn.bind(null, "Customizable profile")}
                />
                <div className="option-3__details">
                    <h4>Customizable profile</h4>
                    <p>Custom theme on your profile</p>
                </div>
                <p className="option-3__cost">
                    {period === "Monthly" ? "+$2/mo" : "+$20/yr"}
                </p>
            </div>
        </div>
    );
}

export default AddOns;
