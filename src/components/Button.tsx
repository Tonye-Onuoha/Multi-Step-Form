type ButtonProps = {
    children: string;
    backButton?: boolean;
    nextButton?: boolean;
    onPress: () => void;
}

function Button(props: ButtonProps) {
    const buttonClass = props.backButton
        ? "steps-button back-button"
        : props.nextButton
          ? "steps-button next-button"
          : "steps-button confirm-button";
    return (
        <button
            className={buttonClass}
            onClick={props.onPress}
            onMouseEnter={(e) => {
                e.currentTarget.style.cursor = "pointer";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.cursor = "default";
            }}>
            {props.children}
        </button>
    );
}

export default Button;
