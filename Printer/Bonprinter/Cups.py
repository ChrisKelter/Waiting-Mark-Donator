import cups

def printMarkCups(filePath):
    conn = cups.Connection()
    printers = conn.getPrinters()
    printer_name = next(iter(printers))
    conn.printFile(printer_name,filePath,"",{}) 