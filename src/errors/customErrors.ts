export class NotFoundError extends Error {
    constructor(message?: string) {
        super(message);
        this.name = "NotFoundError";
    }
}

export class InvalidPasswordError extends Error {
    constructor(message?: string) {
        super(message);
        this.name = "InvalidPasswordError";
    }
}

export class PhoneNumberExist extends Error {
    constructor(message?: string) {
        super(message);
        this.name = "PhoneNumberExist";
    }
}
