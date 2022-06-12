from unidecode import unidecode


def format_for_printer(text: str, max_len: int = 15, ascii_only: bool = True):
    if ascii_only:
        text = linebreaks(substitute(text), max_len)
    return linebreaks(text, max_len)


def substitute(text:str):
    special_chars: tuple = (
        ('ü', "ue"), ('Ü', "Ue"), 
        ('ä', "ae"), ('Ä', "Ae"), 
        ("ö", "oe"), ('Ö', "Oe")
    )

    for original, substitution in special_chars:
        text = text.replace(original, substitution)
        
    text = unidecode(text)
    return text


def linebreaks(string: str, max_len: int):
    if len(string) <= max_len:
        return string

    words = string.split(" ")
    lines = []
    line = ""
    for word in words:
        if line == "":
            line = word
        elif len(line + word) < max_len:
            line += " " + word
        else:
            lines.append(line)
            line = word

    lines.append(line)
    return "\n".join(lines)
