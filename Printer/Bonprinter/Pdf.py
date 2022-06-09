from fpdf import FPDF

from Bonprinter.Formatter import format_for_printer


def create_bon(category, estimated_time, waitingmark, cancellation_nr):
   
    
    # variable pdf
    pdf = FPDF()
    # Add a page
    pdf.add_page()

    # set style and size of font 
    pdf.set_font("Arial", size=15)
     # format the text
    category = format_for_printer(category)
    estimated_time = format_for_printer(estimated_time)
    # create a cell
    pdf.cell(200, 10, txt=category, ln=1, align='C')

    # add another cell
    pdf.set_font("Arial", size=25)
    pdf.cell(200, 10, txt=str(waitingmark), ln=2, align='C')

    # add another cell
    pdf.set_font("Arial", size=10)
    pdf.cell(200, 10, txt=estimated_time, ln=2, align='l')
    pdf.cell(200, 10, txt=cancellation_nr, ln=2, align='l')

    # save the pdf with name .pdf
    pdf.output("bon.pdf")
