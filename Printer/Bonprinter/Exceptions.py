class PaperEmptyError(BaseException):
    def __init__(self, message="Printer has no paper") -> None:
        super().__init__(message)


class PrinterNotFoundError(Exception):
    def __init__(self, message="Printer not plugged in") -> None:
        super().__init__(message)


class PrinterOfflineError(BaseException):
    def __init__(self, message="Printer is offline") -> None:
        super().__init__(message)
