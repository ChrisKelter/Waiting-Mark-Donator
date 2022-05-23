from Bonprinter.Pdf import createBon
from Bonprinter.Cups import printMark

waitingmark = 2004

createBon(category="Test", estimatedTime="22min ", waitingmark=waitingmark, cancelationNr=232334)
printMark(str(waitingmark)+".pdf")
