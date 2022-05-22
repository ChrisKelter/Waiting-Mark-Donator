class PaperEmptyError(BaseException):
    pass

class PrinterNotFoundError(Exception):
    def __init__(self, message="Device not found or not plugged in") -> None:
        super().__init__(message)

class PrinterOfflineError(BaseException):
    pass