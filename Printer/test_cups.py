import os

from Bonprinter.Cups import print_mark_cups
from Bonprinter.Pdf import create_bon

waitingmark = 2004

create_bon(category="Test", estimated_time="22min ",
           waitingmark=waitingmark, cancellation_nr=232334)
print_mark_cups("bon.pdf")
os.unlink("bon.pdf")
