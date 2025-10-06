import Button from "./Button";

function MobileFormFooter(props: { stepNumber: number }) {
    return (
        <div className="form-footer__mobile">
            {props.stepNumber > 1 ? <Button>Go Back</Button> : <Button hidden>Go Back</Button>}
            <Button nextButton>Next Step</Button>
        </div>
    );
}

export default MobileFormFooter;
