import { useState } from "react";

export const useToggle = (initialValue = false) => {
const [value, setValue] = useState(initialValue);

    const handleValueChange = () => {
        setValue((value) => !value)
    };

    return [value, handleValueChange]; // Колаж
};