import cups
from time import sleep


def printMarkCups(filePath):
    conn = cups.Connection()
    printers = conn.getPrinters()
    printer_name = next(iter(printers))
    print_id = conn.printFile(printer_name,filePath,"",{}) 
    # wait until printed
    while conn.getJobs().get(print_id, None):
        sleep(1)
        print(conn.getJobs().get(print_id, None))
