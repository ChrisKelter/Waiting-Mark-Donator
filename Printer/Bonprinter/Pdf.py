from nis import cat
from fpdf import FPDF
from unidecode import unidecode
  

def createBon(category, estimatedTime, waitingmark, cancelationNr):
    # variable pdf
    pdf = FPDF()
    # Add a page
    pdf.add_page()
    
    # set style and size of font 
    pdf.set_font("Arial", size = 15)
    category = unidecode(category)
    estimatedTime = unidecode(estimatedTime)

    # create a cell
    pdf.cell(200, 10, txt = category, ln = 1, align = 'C')
    
    # add another cell
    pdf.set_font("Arial", size = 25)
    pdf.cell(200, 10, txt = str(waitingmark), ln = 2, align = 'C')

    # add another cell
    pdf.set_font("Arial", size = 10)
    pdf.cell(200, 10, txt = estimatedTime, ln = 2, align = 'l')
    pdf.cell(200, 10, txt = cancelationNr, ln = 2, align = 'l')

    # save the pdf with name .pdf
    pdf.output("bon.pdf")