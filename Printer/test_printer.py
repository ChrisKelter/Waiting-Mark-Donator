#from Bonprinter import printBon
from Bonprinter.Usb import printBon
from Bonprinter.Exceptions import PaperEmptyError, PrinterOfflineError, PrinterNotFoundError

try:
    printBon(category="Test", estimatedTime="22min ", waitingmark=2004, cancelationNr=232334)
except PaperEmptyError:
    print("paper is empty")
except PrinterOfflineError:
    print("Printer is offline")
except PrinterNotFoundError:
    print("printer not connected")
except Exception:
    print("Other error")


