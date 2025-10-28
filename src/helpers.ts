type ErrorsObject = {
    name?: string;
    email?: string;
    phoneNumber?: string;
};

type FormData = {
    name: { value: string; errorMessage: string };
    email: { value: string; errorMessage: string };
    phoneNumber: { value: string; errorMessage: string };
};

// This function returns a boolean indicating whether the input-data value is empty.
const valueIsEmpty = (value: string) => value.trim().length === 0;

// This function returns a boolean indicating whether the input-data value is a valid phone number.
const valueIsPhoneNumber = (value: string) => value[0] === "+" && !isNaN(parseInt(value.slice(1)));

// This function validates an email format.
const isValidEmail = (value: string) => {
    const emailRegex = /^[a-zA-Z0-9]*[\._]?[a-zA-Z0-9]*@{1}[a-zA-Z]*_?[a-zA-Z]*\.{1}com$/;
    const isValid = emailRegex.test(value);
    return isValid;
};

// This function handles each input-data value.
const handleInputData = (key: string, value: string, errorObject: ErrorsObject) => {
    if (valueIsEmpty(value)) {
        errorObject[key as keyof typeof errorObject] = "This field is required";
        return;
    }
    if (key === "phoneNumber" && !valueIsPhoneNumber(value)) {
        errorObject[key] = "Please enter a number";
    }
    if (key === "email" && !isValidEmail(value)) {
        errorObject[key] = "Email address format is not valid";
    }
};

// This function returns a boolean indicating whether the input-data values are valid.
const isDataValid = (data: FormData, errorsObject: ErrorsObject) => {
    Object.keys(data).forEach((key: string) => {
        handleInputData(key, data[key as keyof typeof data].value, errorsObject);
    });
    const isValid = Object.keys(errorsObject).length === 0;
    return isValid;
};

// This function validates the input-data.
const validateData = (formData: FormData) => {
    // initialize empty errors-object.
    const errorsObject: ErrorsObject = {};
    const formIsValid = isDataValid(formData, errorsObject);
    if (!formIsValid) {
        return { formIsValid: false, errorsObject };
    }
    return { formIsValid: true, errorsObject };
};

export default validateData;
