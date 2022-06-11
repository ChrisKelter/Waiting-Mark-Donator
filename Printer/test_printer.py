from Bonprinter.Exceptions import PaperEmptyError, PrinterOfflineError, PrinterNotFoundError
from Bonprinter.Usb import print_mark

try:
    print_mark(category="Test", estimated_time="22min ", waitingmark="2004", cancellation_nr="232334")
except PaperEmptyError:
    print("paper is empty")
except PrinterOfflineError:
    print("Printer is offline")
except PrinterNotFoundError:
    print("printer not connected")
except Exception:
    print("Other error")
