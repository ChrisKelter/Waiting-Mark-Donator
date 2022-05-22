from escpos import *
import Exceptions


def printBon(category, estimatedTime, waitingmark, cancelationNr):
    Printer = None
    try:
        Printer = printer.Usb(0x0416, 0x5011, 0)
        if not Printer.is_online():
            raise PrinterOfflineError
            print("ERROR: printer is offline")
            return
        
        if Printer.paper_status() == 1:
            print("paper is getting empty")
        
        if Printer.paper_status() == 0:
            print("ERROR: paper is empty")
            return
        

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

        Printer.text("Vermutete wartezeit: ", estimatedTime, "\n")
        Printer.text("Abbruchcode: ", cancelationNr)

        Printer.text("\n\n\n")
        Printer.cut()

        Printer.close()

    except:
        if(Printer != None):
            Printer.close()
        print("ERROR: error during printing")
        raise # re raises the previous exception