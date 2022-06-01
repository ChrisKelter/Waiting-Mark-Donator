from enum import IntEnum
from flask import Flask
from flask import request
from flask_cors import CORS
# import Bonprinter functonlaity
from Bonprinter.Usb import printMark
from Bonprinter.Exceptions import PaperEmptyError, PrinterOfflineError, PrinterNotFoundError
# import Cups printer functionality
from Bonprinter.Pdf import createBon
from Bonprinter.Cups import printMarkCups
import os
# imports for authentication
from flask_jwt_extended import jwt_required
from flask_jwt_extended import JWTManager
import requests

from configuration import Configuration
config = Configuration()
backend_host = config.get_config('backend', 'host')

def loadPublicKey():
    keyfile = config.get_config('backend', 'keyfile')
    if(keyfile != None):
        with open(keyfile, 'r') as f:
            return f.read()
    else:
        keyUrl = backend_host + '/api/auth/publickey'
        return requests.get(keyUrl).text  

class ErrorCode(IntEnum):
    PAPER_EMPTY = 520
    PRINTER_OFFLINE = 521
    PRINTER_NOT_FOUND = 522


app = Flask(__name__)
CORS(app, origins=[backend_host])

jwt = JWTManager(app)
app.config["JWT_PUBLIC_KEY"] = loadPublicKey()
app.config["JWT_ALGORITHM"] = "RS256"
app.config["JWT_DECODE_ALGORITHMS"] = ["RS256"]
app.config["JWT_DECODE_AUDIENCE"] = "wmd-printer"
app.config["JWT_DECODE_ISSUER"] = "wmd-server"


@app.route('/')
def info_page():
    return 'The printer service is currently running...'


@app.route('/print', methods=['POST'])
@jwt_required
def printThermal():
    content_type = request.headers.get('Content-Type')
    if (content_type == 'application/json'):
        data = request.get_json()
        try:
            printMark(
                category=data['category'],
                estimatedTime=data['estimatedTime'],
                waitingmark=data['waitingmark'],
                cancelationNr=data['cancelationNr'])
            return "successfully printed", 200
        except PaperEmptyError:
            return "Printer has no paper!", int(ErrorCode.PAPER_EMPTY)
        except PrinterOfflineError:
            return "Printer is offline", int(ErrorCode.PRINTER_OFFLINE)
        except PrinterNotFoundError:
            return "printer not found or not plugged in", int(
                ErrorCode.PRINTER_NOT_FOUND)
        except Exception:
            return "Unexpcted error!", 500

    else:
        return 'Content-Type not supported!', 406


@app.route('/printCups', methods=['POST'])
@jwt_required()
def printCups():
    content_type = request.headers.get('Content-Type')
    if (content_type == 'application/json'):
        data = request.get_json()
        try:
            createBon(
                category=data['category'],
                estimatedTime=data['estimatedTime'],
                waitingmark=data['waitingmark'],
                cancelationNr=data['cancelationNr'])
            printMarkCups("bon.pdf")
            os.unlink("bon.pdf")
            return "successfully printed", 200
        except Exception:
            return "Unexpcted error!", 500

    else:
        return 'Content-Type not supported!', 406


if __name__ == "__main__":
    app.run(host="0.0.0.0")
