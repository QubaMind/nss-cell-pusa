export const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validateRequiredField = (value: string): boolean => {
    return value.trim().length > 0;
};

export const validatePassword = (password: string): boolean => {
    const minLength = 8;
    return password.length >= minLength;
};

export const validateUsername = (username: string): boolean => {
    const usernameRegex = /^[a-zA-Z0-9_]{3,}$/;
    return usernameRegex.test(username);
};