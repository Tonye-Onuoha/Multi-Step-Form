import { useState } from "react";
import arcadeIcon from "../assets/images/icon-arcade.svg";
import advancedIcon from "../assets/images/icon-advanced.svg";
import proIcon from "../assets/images/icon-pro.svg";
import Switch from "react-switch";

type PlanSelectorProps = {
    onChangePlan: (plan: string) => void;
    onChangePeriod: (period: string) => void;
}

function PlanSelector(props: PlanSelectorProps) {
    const [selectedPlan, setSelectedPlan] = useState<string>("Arcade");
    const [isChecked, setIsChecked] = useState<boolean>(false);
    const isMonthly = isChecked ? false : true;

    const handleSwitch = () => {
        const period = isChecked ? "Monthly" : "Yearly";
        props.onChangePeriod(period);
        setIsChecked(!isChecked);
    }

    const handlePlan = (plan: string) => {
        props.onChangePlan(plan);
        setSelectedPlan(plan);
    }

    return (
        <div className="plan-selector step-content">
            <h1 className="plan-selector__title">Select your plan</h1>
            <p className="plan-selector__text">
                You have the option of monthly or yearly billing.
            </p>
            <div
                className={
                    selectedPlan === "Arcade"
                        ? "plan-selector__plan selected-plan"
                        : "plan-selector__plan"
                }
                onClick={handlePlan.bind(null, "Arcade")}
            >
                <img src={arcadeIcon} alt="arcade icon" />
                <div className="plan__details">
                    <h4 className="plan__details__title">Arcade</h4>
                    <p>{isMonthly ? "$9/mo" : "$90/yr"}</p>
                    {!isMonthly && (
                        <p className="yearly-discount">2 months free</p>
                    )}
                </div>
            </div>
            <div
                className={
                    selectedPlan === "Advanced"
                        ? "plan-selector__plan selected-plan"
                        : "plan-selector__plan"
                }
                onClick={handlePlan.bind(null, "Advanced")}
            >
                <img src={advancedIcon} alt="advanced icon" />
                <div className="plan__details">
                    <h4 className="plan__details__title">Advanced</h4>
                    <p>{isMonthly ? "$12/mo" : "$120/yr"}</p>
                    {!isMonthly && (
                        <p className="yearly-discount">2 months free</p>
                    )}
                </div>
            </div>
            <div
                className={
                    selectedPlan === "Pro"
                        ? "plan-selector__plan selected-plan"
                        : "plan-selector__plan"
                }
                onClick={handlePlan.bind(null, "Pro")}
            >
                <img src={proIcon} alt="pro icon" />
                <div className="plan__details">
                    <h4 className="plan__details__title">Pro</h4>
                    <p>{isMonthly ? "$15/mo" : "$150/yr"}</p>
                    {!isMonthly && (
                        <p className="yearly-discount">2 months free</p>
                    )}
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
