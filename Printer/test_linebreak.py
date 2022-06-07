def linebreaks(string: str, max: int = 15):
    if len(string) <= max:
        return string

    words = string.split(" ")
    lines = []
    line = ""
    for word in words:
        if line == "":
            line = word
        elif len(line + word) < max:
            line += " " + word
        else:
            lines.append(line)
            line = word

    lines.append(line)
    return "\n".join(lines)


print(15 * "-")
print(linebreaks(15 * "x"))
print(15 * "-")
print(linebreaks(15 * "x" + " y"))
print(15 * "-")
print(linebreaks("Hello"))
print(15 * "-")
print(linebreaks("Hello World"))
print(15 * "-")
print(linebreaks("Hello World how are you"))
print(15 * "-")
print(linebreaks("Hello World how are you today on this lovely sunday afternoon"))
print(15 * "-")
