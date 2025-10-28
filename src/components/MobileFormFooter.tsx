import Button from "./Button";

type FormFooterProps = {
    stepNumber: number;
    onIncreaseStep: () => void;
    onDecreaseStep: () => void;
};

function MobileFormFooter(props: FormFooterProps) {
    return (
        <div className="form-footer__mobile">
            {props.stepNumber > 1 ? (
                <Button onPress={props.onDecreaseStep} backButton>
                    Go Back
                </Button>
            ) : (
                <p>Go Back</p>
            )}
            <Button
                onPress={props.onIncreaseStep}
                nextButton={props.stepNumber !== 4}
            >
                {props.stepNumber === 4 ? "Confirm" : "Next Step"}
            </Button>
        </div>
    );
}

export default MobileFormFooter;
