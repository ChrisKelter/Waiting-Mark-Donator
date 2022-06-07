import configparser


class Configuration:
    def __init__(self, config_file='config.ini'):
        self.config = configparser.ConfigParser()
        self.config.read(config_file)

    def get_config(self, section, option):
        return self.config.get(section, option, fallback=None)
