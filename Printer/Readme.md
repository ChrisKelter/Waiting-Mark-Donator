# WMD printing server

## Installation

```sh
#install cups
sudo apt-get install libcups2-dev

# install pipenv
pip3 install --user pipenv

# install packages specified in pip file
pipenv install

# activate virtual environment
pipenv shell

# start server in virtual environment
python3 server.py
```

## Setup

### Get the ids of the printer

Find ID of printer with

```sh
lsusb
# Bus 001 Device 009: ID 1504:002b Bixolon CO LTD SRP-350III
```

Get interface id and endpoint address with

```sh
lsusb -vvv -d 1504:002b | grep iInterface
# iInterface 0
lsusb -vvv -d 1504:002b | grep bEndpointAddress | grep OUT
# bEndpointAddress 0x02 EP 2 OUT
```

### Give user the right to write to the printer via usb

Create rule file `printer.rule` in `/lib/udev/rules.d/`

```rules
SUBSYSTEM=="usb", ATTR{idVendor}=="1504", ATTR{idProduct}=="002b", MODE="0666"
```

Restart udev rules

```sh
udevadm control --reload-rules && udevadm trigger
```


Install dependencies for cryptography
```sh
sudo apt-get install python3-dev libffi-dev cargo
```