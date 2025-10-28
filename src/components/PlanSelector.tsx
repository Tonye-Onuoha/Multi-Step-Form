import { useState } from "react";
import arcadeIcon from "../assets/images/icon-arcade.svg";
import advancedIcon from "../assets/images/icon-advanced.svg";
import proIcon from "../assets/images/icon-pro.svg";
import Switch from "react-switch";

function PlanSelector() {
    const [isChecked, setIsChecked] = useState<boolean>(false);

    const handleSwitch = () => setIsChecked(!isChecked);
    return (
        <div className="plan-selector step-content">
            <h1 className="plan-selector__title">Select your plan</h1>
            <p className="plan-selector__text">
                You have the option of monthly or yearly billing.
            </p>
            <div className="plan-selector__plan">
                <img src={arcadeIcon} alt="arcade icon"/>
                <div className="plan__details">
                    <h4>Arcade</h4>
                    <p>$90/year</p>
                    <p>2 months free</p>
                </div>
            </div>
            <div className="plan-selector__plan">
                <img src={advancedIcon} alt="advanced icon"/>
                <div className="plan__details">
                    <h4>Advanced</h4>
                    <p>$120/year</p>
                    <p>2 months free</p>
                </div>
            </div>
            <div className="plan-selector__plan">
                <img src={proIcon} alt="pro icon"/>
                <div className="plan__details">
                    <h4>Pro</h4>
                    <p>$150/year</p>
                    <p>2 months free</p>
                </div>
            </div>
            <div className="plan-selector__billing-period">
                <p>Monthly</p>
                <Switch
                    onChange={handleSwitch}
                    checked={isChecked}
                    uncheckedIcon={false}
                    checkedIcon={false}
                    offColor="#02295a"
                    onColor="#02295a"
                />
                <p>Yearly</p>
            </div>
        </div>
    );
}

export default PlanSelector;
