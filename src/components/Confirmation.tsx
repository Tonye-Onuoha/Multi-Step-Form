import { PLANS_COST, ADDONS_COST } from "../helpers";

type ConfirmationProps = {
    selectedPlan: string;
    selectedAddOns: string[];
    isChecked: boolean;
    onChangePlan: () => void;
};

function Confirmation(props: ConfirmationProps) {
    const period = props.isChecked ? "Yearly" : "Monthly";
    const planCost =
        PLANS_COST[props.selectedPlan as keyof typeof PLANS_COST][period];
    let addOnsTotal = 0;
    const addOns = props.selectedAddOns.map((addOn: string) => {
        const addOnCost =
            ADDONS_COST[addOn as keyof typeof ADDONS_COST][period];
        addOnsTotal += addOnCost;
        return (
            <div className="confirmation__add-ons">
                <p>{addOn}</p>
                <p>
                    {period === "Monthly"
                        ? `$${addOnCost}/mo`
                        : `$${addOnCost}/yr`}
                </p>
            </div>
        );
    });

    const totalCost = planCost + addOnsTotal;

    const handleChangePlan = () => props.onChangePlan();

    return (
        <div className="confirmation step-content">
            <h1 className="confirmation__title">Finishing up</h1>
            <p className="confirmation__text">
                Double-check everything looks OK before confirming.
            </p>
            <div className="confirmation__details">
                <div className="confirmation__selected-plan">
                    <div className="selected-plan__type">
                        <h4>{`${props.selectedPlan} (${period})`}</h4>
                        <p>
                            <u
                                onClick={handleChangePlan}
                                onMouseEnter={(e) =>
                                    (e.currentTarget.style.cursor = "pointer")
                                }
                            >
                                Change
                            </u>
                        </p>
                    </div>
                    <p>
                        {period === "Monthly"
                            ? `$${planCost}/mo`
                            : `$${planCost}/yr`}
                    </p>
                </div>
                {addOns}
            </div>
            <div className="confirmation__total">
                <p>
                    {period === "Monthly"
                        ? "Total (per month)"
                        : "Total (per year)"}
                </p>
                <p>
                    {period === "Monthly"
                        ? `$${totalCost}/mo`
                        : `$${totalCost}/yr`}
                </p>
            </div>
        </div>
    );
}

export default Confirmation;
