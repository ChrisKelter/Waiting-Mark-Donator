from fpdf import FPDF
  

def createBon(category, estimatedTime, waitingmark, cancelationNr):
    # save FPDF() class into a 
    # variable pdf
    pdf = FPDF()
    # Add a page
    pdf.add_page()
    
    # set style and size of font 
    # that you want in the pdf
    pdf.set_font("Arial", size = 15)
    
    # create a cell
    pdf.cell(200, 10, txt = category, ln = 1, align = 'C')
    
    # add another cell
    pdf.set_font("Arial", size = 25)
    pdf.cell(200, 10, txt = str(waitingmark), ln = 2, align = 'C')

    # add another cell
    pdf.set_font("Arial", size = 10)
    pdf.cell(200, 10, txt = "Vermutete Wartezeit: "+str(estimatedTime), ln = 2, align = 'l')
    pdf.cell(200, 10, txt = "Abbruchcode: "+str(cancelationNr), ln = 2, align = 'l')
    
    # save the pdf with name .pdf
    pdf.output(str(waitingmark)+".pdf")