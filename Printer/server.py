from flask import Flask
from flask import request, jsonify
from Bonprinter import Usb, Exceptions
from Bonprinter.Usb import Exceptions

app = Flask(__name__)
@app.route('/')
def info_page():
    return 'The printer service is currently running...'
@app.route('/print', methods=['POST'])
def print():
    data = request.form
    category = data.get('category')
    estimatedTime = data.get('estimatedTime')
    waitingmark = data.get('waitingmark')
    cancelationNr = data.get('cancelationNr')

