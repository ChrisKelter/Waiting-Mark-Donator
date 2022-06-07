from time import sleep

import cups


def print_mark_cups(file_path):
    conn = cups.Connection()
    printers = conn.getPrinters()
    printer_name = next(iter(printers))
    print_id = conn.printFile(printer_name, file_path, "", {})
    # wait until printed
    while conn.getJobs().get(print_id, None):
        sleep(1)
<<<<<<< HEAD
        print(conn.getJobs().get(print_id, None))
=======
>>>>>>> main
