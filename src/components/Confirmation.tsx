type ConfirmationProps = {
    selectedPlan: string;
    period: string;
}

function Confirmation(props: ConfirmationProps) {
    return (
        <div className="confirmation step-content">
            <h1 className="confirmation__title">Finishing up</h1>
            <p className="confirmation__text">Double-check everything looks OK before confirming.</p>
            <div className="confirmation__details">
                <div className="confirmation__selected-plan">
                    <div className="selected-plan__type">
                        <h4>{`${props.selectedPlan} (${props.period})`}</h4>
                        <p>
                            <u>Change</u>
                        </p>
                    </div>
                    <p>{props.period === "Monthly" ? "+$9/mo" : "$90/yr"}</p>
                </div>
                <div className="confirmation__add-ons">
                    <p>Online service</p>
                    <p>{props.period === "Monthly" ? "+$1/mo" : "+$10/yr"}</p>
                </div>
                <div className="confirmation__add-ons">
                    <p>Local storage</p>
                    <p>{props.period === "Monthly" ? "+$2/mo" : "+$20/yr"}</p>
                </div>
            </div>
            <div className="confirmation__total">
                <p>{props.period === "Monthly" ? "Total (per month)" : "Total (per year)"}</p>
                <p>{props.period === "Monthly" ? "+$12/mo" : "$120/yr"}</p>
            </div>
        </div>
    );
}

export default Confirmation;
