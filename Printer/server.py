import os
from enum import IntEnum
import traceback
import requests
from flask import Flask
from flask import request
from flask_cors import CORS
from flask_jwt_extended import JWTManager
# imports for authentication
from flask_jwt_extended import jwt_required

from Bonprinter.Cups import print_mark_cups
from Bonprinter.Exceptions import PaperEmptyError, PrinterOfflineError, PrinterNotFoundError
# import Cups printer functionality
from Bonprinter.Pdf import create_bon
# import Bonprinter functionality
from Bonprinter.Usb import print_mark
from configuration import Configuration

config = Configuration()
backend_host = config.get_config('backend', 'host')


def load_public_key():
    keyfile = config.get_config('backend', 'keyfile')
    if keyfile is not None:
        with open(keyfile, 'r') as f:
            return f.read()
    else:
        key_url = backend_host + '/api/auth/publickey'
        return requests.get(key_url).text


class ErrorCode(IntEnum):
    PAPER_EMPTY = 520
    PRINTER_OFFLINE = 521
    PRINTER_NOT_FOUND = 522


app = Flask(__name__)
CORS(app, origins=[backend_host])

jwt = JWTManager(app)
app.config["JWT_PUBLIC_KEY"] = load_public_key()
app.config["JWT_ALGORITHM"] = "RS256"
app.config["JWT_DECODE_ALGORITHMS"] = ["RS256"]
app.config["JWT_DECODE_AUDIENCE"] = "wmd-printer"
app.config["JWT_DECODE_ISSUER"] = "wmd-server"


@app.route('/')
def info_page():
    return 'The printer service is currently running...'


@app.route('/print', methods=['POST'])
@jwt_required()
def print_thermal():
    content_type = request.headers.get('Content-Type')
    if content_type == 'application/json':
        data = request.get_json()
        print(data)
        try:
            print_mark(
                category=data['category'],
                estimated_time=data['estimatedTime'],
                waitingmark=data['waitingmark'],
                cancellation_nr=data['cancelationNr'])
            return "successfully printed", 200
        except PaperEmptyError:
            return "Printer has no paper!", int(ErrorCode.PAPER_EMPTY)
        except PrinterOfflineError:
            return "Printer is offline", int(ErrorCode.PRINTER_OFFLINE)
        except PrinterNotFoundError:
            return "printer not found or not plugged in", int(
                ErrorCode.PRINTER_NOT_FOUND)
        except Exception as e:
            traceback.print_exc()
            return "Unexpected error!", 500

    else:
        return 'Content-Type not supported!', 406


@app.route('/printCups', methods=['POST'])
@jwt_required()
def print_cups():
    content_type = request.headers.get('Content-Type')
    if content_type == 'application/json':
        data = request.get_json()
        try:
            create_bon(
                category=data['category'],
                estimated_time=data['estimatedTime'],
                waitingmark=data['waitingmark'],
                cancellation_nr=data['cancelationNr'])
            print_mark_cups("bon.pdf")
            os.unlink("bon.pdf")
            return "successfully printed", 200
        except Exception as e:
            traceback.print_exc()
            return "Unexpected error!", 500

    else:
        return 'Content-Type not supported!', 406


if __name__ == "__main__":
    app.run(host="0.0.0.0")
