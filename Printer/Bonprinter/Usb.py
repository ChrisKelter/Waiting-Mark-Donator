from escpos import *
from escpos.exceptions import USBNotFoundError
from usb.core import NoBackendError

from .Exceptions import PaperEmptyError, PrinterNotFoundError, PrinterOfflineError
from .Formatter import format_for_printer


def print_mark(category, estimated_time, waitingmark, cancellation_nr):
    Printer = None
    try:
        # usb ids found out using: https://python-escpos.readthedocs.io/en/latest/user/usage.html
        Printer = printer.Usb(0x1504, 0x002b, 0, out_ep=0x02)
        # Printer = printer.File("/dev/usb/lp0")

        # printer might not support these operations
        online = True
        paper_status = 2
        try:
            online = Printer.is_online()
            paper_status = Printer.paper_status()
        except Exception as e:
            print("could not get printer details")
            print(type(e), e)

        if not online:
            raise PrinterOfflineError

        # paper is almost empty
        if paper_status == 1:
            print("paper is almost empty")

        if paper_status == 0:
            raise PaperEmptyError

        # format
        category = format_for_printer(category)
        estimated_time = format_for_printer(estimated_time)

        # START PRINTING:
        Printer.set(align="CENTER", width=4, height=4)
        # Printer.image(LOGO_PATH, impl="bitImageColumn")
        Printer.text("\n\n")
        Printer.text(category)
        Printer.text("\n\n")

        Printer.set(align="CENTER", width=8, height=8)
        Printer.text(waitingmark)

        Printer.set(align="LEFT", width=1, height=1)
        Printer.text("\n\n")

        Printer.text(estimated_time)
        Printer.text("\n")
        Printer.text(cancellation_nr)

        Printer.text("\n\n\n")
        Printer.cut()

    except (USBNotFoundError, NoBackendError):
        raise PrinterNotFoundError

    except (PaperEmptyError, PrinterOfflineError):
        raise  # re raises the previous exception
    except Exception as e:
        print(type(e), e)
        # if unknown exception happened, assume that the paper is empty until other possible reasons are found
        raise PaperEmptyError
    finally:
        if Printer is not None:
            Printer.close()
