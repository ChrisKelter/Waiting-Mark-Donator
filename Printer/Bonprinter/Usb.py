from escpos import *
from .Exceptions import PaperEmptyError, PrinterNotFoundError, PrinterOfflineError
from escpos.exceptions import USBNotFoundError


def printMark(category, estimatedTime, waitingmark, cancelationNr):
    Printer = None
    try:
        # usb ids found out using: https://python-escpos.readthedocs.io/en/latest/user/usage.html
        Printer = printer.Usb(0x1504, 0x002b, 0)
        #Printer = printer.File("/dev/usb/lp0")
        if not Printer.is_online():
            raise PrinterOfflineError
        
        # paper is almost empty
        if Printer.paper_status() == 1:
            print("paper is almost empty")
        
        if Printer.paper_status() == 0:
            raise PaperEmptyError
        

        # START PRINTING:
        Printer.set(align="CENTER", width=4, height=4)
        #Printer.image(LOGO_PATH, impl="bitImageColumn")
        Printer.text("\n\n")
        Printer.text(category)
        Printer.text("\n\n")

        Printer.set(align="CENTER", width=8, height=8)
        Printer.text(waitingmark)
        
        Printer.set(align="LEFT", width=1, height=1)
        Printer.text("\n\n")

        Printer.text(estimatedTime)
        Printer.text("\n")
        Printer.text(cancelationNr)

        Printer.text("\n\n\n")
        Printer.cut()

        Printer.close()

    except USBNotFoundError:
        if(Printer != None):
            Printer.close()
        raise PrinterNotFoundError

    except (PaperEmptyError, PrinterOfflineError) as e:
        if(Printer != None):
            Printer.close()
        raise # re raises the previous exception
    except Exception:
        raise