from Bonprinter.Pdf import createBon
from Bonprinter.Cups import printMarkCups
import os

waitingmark = 2004

createBon(category="Test", estimatedTime="22min ", waitingmark=waitingmark, cancelationNr=232334)
printMarkCups(str(waitingmark)+".pdf")
os.unlink(str(waitingmark)+".pdf")