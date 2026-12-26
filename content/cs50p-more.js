// Further original reading on the course's supporting concepts.
const morePythonLessons = [
 [
 ["Pseudocode","Before writing Python, describe the steps in ordinary words. For a tea timer, ask for a duration, count down and announce the finish. Then turn each step into code.","# Ask for a name\n# Show a greeting\nname = 'Ari'\nprint('Hello', name)","Comments help explain intent and do not run."],
 ["Scope","A name created inside a function usually belongs to that function. Return a value if the caller needs it. Prefer passing values as parameters to changing global state.","def make_label(name):\n    label = name.upper()\n    return label\n\nprint(make_label('Sam'))","A local name is generally unavailable outside its function."]
 ],
 [
 ["Nested decisions","An if can sit inside another if. The inner check runs only when the outer branch is entered. Combining simple conditions can sometimes make the rule easier to read.","age = 14\nif age >= 12:\n    if age < 18:\n        print('Teen ticket')","Test the values on both sides of every boundary."],
 ["Short circuiting","Python stops evaluating and when the left side is false. It stops evaluating or when the left side is true. This can protect an operation that would otherwise fail.","text = ''\nif text and text[0] == 'A':\n    print('Starts with A')","The second expression is skipped for empty text."]
 ],
 [
 ["Break and continue","break exits the nearest loop. continue skips to the next iteration. Use them sparingly when they make the stopping or skipping rule clearer.","for n in range(5):\n    if n == 2:\n        continue\n    if n == 4:\n        break\n    print(n)","The output is 0, 1 and 3."],
 ["Dictionary lookup","A dictionary can look up a value by its key. The get method supplies a default when the key is missing. items gives key-value pairs for looping.","scores = {'Ada': 8, 'Lin': 9}\nfor name, score in scores.items():\n    print(name, score)\nprint(scores.get('Jo', 0))","Directly indexing a missing key raises KeyError."]
 ],
 [
 ["Specific handlers","Catch the error types you expect. Separate handlers can respond differently to bad values and missing files. Unexpected errors should remain visible while debugging.","try:\n    n = int('oops')\nexcept ValueError:\n    print('Enter a whole number')","A broad except can hide unrelated programming mistakes."],
 ["Validation and cleanup","Raise an exception when a function receives a value it cannot accept. A finally block runs whether the try succeeds or fails and can clean up resources.","def set_level(n):\n    if n < 0:\n        raise ValueError('Negative level')\n    return n","Choose an exception type that describes the problem."]
 ],
 [
 ["Your own module","A Python file can hold reusable functions. Another file can import them. A main guard runs code when the file is executed directly and skips it when imported.","def greet(name):\n    return 'Hi ' + name\n\nif __name__ == '__main__':\n    print(greet('Ada'))","Avoid running interactive prompts on import."],
 ["Reading API responses","An API may return structured data such as JSON. Check the response status before reading fields. Network requests can fail, so handle errors and set a timeout.","import json\ntext = '{\"price\": 12.5}'\ndata = json.loads(text)\nprint(data['price'])","A response can be missing expected fields."]
 ],
 [
 ["Testing exceptions","A test can verify that invalid input raises the right exception. A with block around the call lets pytest check that an error occurred.","import pytest\n\ndef test_conversion():\n    with pytest.raises(ValueError):\n        int('oops')","Place only the operation expected to fail inside the block."],
 ["Tests and modules","Keep the program in one file and tests in another. Import the function under test. Running pytest from the project folder discovers matching test files.","# In test_math_tools.py\n# from math_tools import square\ndef test_zero():\n    assert 0 * 0 == 0","A real test should call your imported function."]
 ],
 [
 ["Writing rows","A CSV writer handles commas and quoting for you. DictWriter needs field names and can write a header before rows. Open CSV files with newline set to an empty string.","import csv\nwith open('scores.csv', 'w', newline='', encoding='utf-8') as f:\n    writer = csv.writer(f)\n    writer.writerow(['name', 'score'])\n    writer.writerow(['Ada', 8])","Writing to an existing file can replace its contents."],
 ["Paths","A relative path starts from the current working directory. pathlib can join path parts and help inspect names. Check the working directory when a file seems missing.","from pathlib import Path\npath = Path('notes') / 'today.txt'\nprint(path.name)","A file name and a full path are different."]
 ],
 [
 ["Groups","Parentheses capture part of a match. Use group with the group number to retrieve captured text. Named groups can make complex patterns easier to read.","import re\nm = re.fullmatch(r'(\\d+)-(\\d+)', '12-34')\nif m:\n    print(m.group(1), m.group(2))","Check that a match exists before calling group."],
 ["Escaping and boundaries","Some characters have special meaning in patterns. Escape a dot when you need a literal dot. A word boundary marks a transition between word and non-word characters.","import re\nprint(bool(re.search(r'\\bcat\\b', 'a cat!')))","A word boundary is not a visible character."]
 ],
 [
 ["Independent objects","Two instances can have different attribute values. Set per-instance state inside __init__. A mutable class attribute can be shared across instances.","class Bag:\n    def __init__(self):\n        self.items = []\n\na, b = Bag(), Bag()\na.items.append('pen')\nprint(b.items)","Here b.items stays empty."],
 ["Getters and setters","A property getter controls reading an attribute. A setter can validate an assignment. Store the value under a different internal name to avoid calling the setter repeatedly.","class Box:\n    def __init__(self):\n        self._size = 0\n    @property\n    def size(self):\n        return self._size\n    @size.setter\n    def size(self, value):\n        if value < 0:\n            raise ValueError\n        self._size = value","Assigning to the internal name avoids recursion."]
 ],
 [
 ["Command-line options","argparse can parse named options and produce help text. Define each option before parsing. The result exposes values as attributes.","import argparse\nparser = argparse.ArgumentParser()\nparser.add_argument('--name', default='friend')\nargs = parser.parse_args([])\nprint(args.name)","Pass no list to parse_args in a normal command-line program."],
 ["Recursive thinking","A recursive function needs a base case and a smaller input on each call. Trace a small input by hand. A loop is often simpler for long sequences.","def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(3))","For this example, use nonnegative whole numbers."]
 ],
 [
 ["Plan milestones","Write a short list of features and build the simplest one first. After each milestone, run a test and save your work. A clear README helps another person use the program.","# Example milestone list\n# 1. Read study sessions\n# 2. Calculate totals\n# 3. Display a report","Keep your own project idea and implementation original."]
 ]
];
morePythonLessons.forEach((lessons,i)=>window.CS50_TRACK[i].topics.push(...lessons));
