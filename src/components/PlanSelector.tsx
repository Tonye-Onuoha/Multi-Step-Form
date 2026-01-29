import arcadeIcon from "../assets/images/icon-arcade.svg";
import advancedIcon from "../assets/images/icon-advanced.svg";
import proIcon from "../assets/images/icon-pro.svg";
import Switch from "react-switch";

type PlanSelectorProps = {
    selectedPlan: string;
    isChecked: boolean;
    onSelectPlan: (plan: string) => void;
    onHandleSwitch: () => void;
};

function PlanSelector(props: PlanSelectorProps) {
    const isMonthly = props.isChecked ? false : true;

    return (
        <>
            <div className="plan-selector__mobile step-content">
                <h1 className="plan-selector__title">Select your plan</h1>
                <p className="plan-selector__text">
                    You have the option of monthly or yearly billing.
                </p>
                <div
                    className={
                        props.selectedPlan === "Arcade"
                            ? "plan-selector__plan selected-plan"
                            : "plan-selector__plan"
                    }
                    onClick={props.onSelectPlan.bind(null, "Arcade")}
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
                        props.selectedPlan === "Advanced"
                            ? "plan-selector__plan selected-plan"
                            : "plan-selector__plan"
                    }
                    onClick={props.onSelectPlan.bind(null, "Advanced")}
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
                        props.selectedPlan === "Pro"
                            ? "plan-selector__plan selected-plan"
                            : "plan-selector__plan"
                    }
                    onClick={props.onSelectPlan.bind(null, "Pro")}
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
                        onChange={props.onHandleSwitch}
                        checked={props.isChecked}
                        uncheckedIcon={false}
                        checkedIcon={false}
                        offColor="#02295a"
                        onColor="#02295a"
                    />
                    <p>Yearly</p>
                </div>
            </div>
            <div className="plan-selector__desktop">
                <h1 className="plan-selector__title">Select your plan</h1>
                <p className="plan-selector__text">
                    You have the option of monthly or yearly billing.
                </p>
                <div className="plans-container">
                    <div
                        className={
                            props.selectedPlan === "Arcade"
                                ? "plan-selector__plan selected-plan"
                                : "plan-selector__plan"
                        }
                        onClick={props.onSelectPlan.bind(null, "Arcade")}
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
                            props.selectedPlan === "Advanced"
                                ? "plan-selector__plan selected-plan"
                                : "plan-selector__plan"
                        }
                        onClick={props.onSelectPlan.bind(null, "Advanced")}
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
                            props.selectedPlan === "Pro"
                                ? "plan-selector__plan selected-plan"
                                : "plan-selector__plan"
                        }
                        onClick={props.onSelectPlan.bind(null, "Pro")}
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
                </div>
                <div className="plan-selector__billing-period">
                    <p>Monthly</p>
                    <Switch
                        onChange={props.onHandleSwitch}
                        checked={props.isChecked}
                        uncheckedIcon={false}
                        checkedIcon={false}
                        offColor="#02295a"
                        onColor="#02295a"
                    />
                    <p>Yearly</p>
                </div>
            </div>
        </>

    );
}

export default PlanSelector;
