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

export class ServerError extends Error {
    constructor(message?: string) {
        super(message);
        this.name = "ServerError";
    }
}

export class FileSizeExceedsError extends Error {
    constructor(message?: string) {
        super(message);
        this.name = "FileSizeExceedsError";
    }
}

export class FileAlreadyExistsError extends Error {
    constructor(message?: string) {
        super(message);
        this.name = "FileAlreadyExistsError";
    }
}
