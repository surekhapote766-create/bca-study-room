// Original lessons for the second half of CS50P.
window.CS50_TRACK.push(
{
 title:"Unit tests",goal:"Check behavior automatically and find mistakes early.",
 topics:[
 ["Assertions","An assert checks a condition. If it is false, Python raises AssertionError. Tests should check expected results using small, clear examples.","def square(n):\n    return n * n\n\nassert square(3) == 9\nassert square(0) == 0","An assertion checks a value. It does not print the result."],
 ["Pytest","Pytest discovers functions whose names start with test_ in files named test_*.py or *_test.py. Run pytest in the folder containing your tests.","def test_square():\n    assert square(2) == 4","Import the function under test from its module."],
 ["Edges and failures","Test normal values, boundary values and invalid inputs. pytest.raises checks that a specific exception is raised.","import pytest\n\ndef test_bad_number():\n    with pytest.raises(ValueError):\n        int('cat')","A test should fail when the behavior is wrong."],
 ["Test design","Give each test one clear purpose. A program can pass one example and still fail on zero, negatives or empty text. Keep tests independent.","def test_empty():\n    assert len('') == 0","Run tests after each small change."]
 ],
 checks:[
 ["What happens when assert False runs?","AssertionError","ValueError","Nothing","A failed assertion raises AssertionError."],
 ["Which name does pytest discover?","test_total","total_test_case","check_total","Functions beginning with test_ are discovered."],
 ["What checks for an expected exception?","pytest.raises","pytest.print","pytest.return","Use a with block around the call."],
 ["Which is a useful boundary for an empty-list function?","[]","[9, 8]","[1, 2, 3]","An empty list tests the edge case."],
 ["Why use independent tests?","Failures are easier to isolate","They need no assertions","They always pass","Independent tests do not rely on execution order."]
 ],
 practice:["test_even","Write test_even(check). Assert that check(2) is True and check(3) is False.",[],"tests"],
 tasks:[
 ["test_twttr","Testing twttr","Testing text","Which inputs contain vowels, consonants and uppercase letters?","Consider an empty string and punctuation."],
 ["test_bank","Testing bank","Testing conditions","Identify every boundary in the original program.","Check cases that exercise each possible outcome."],
 ["test_plates","Testing plates","Testing validators","List the separate rules for a valid plate.","Try one test that breaks each rule independently."],
 ["test_fuel","Testing fuel","Testing exceptions","Which inputs are valid fractions and which should fail?","Consider zero denominators and out-of-range values."]
 ]
},
{
 title:"File I/O",goal:"Read and write text, tables and binary files safely.",
 topics:[
 ["Opening files","open creates a file object. A with block closes it automatically. Read mode is r, write mode is w and append mode is a.","with open('notes.txt', 'w', encoding='utf-8') as f:\n    f.write('Hello\\n')","Write mode can overwrite an existing file."],
 ["Reading text","Iterating over a file gives one line at a time. strip removes whitespace at the ends, including the newline. read returns the whole text.","with open('notes.txt', encoding='utf-8') as f:\n    for line in f:\n        print(line.strip())","Be careful if spaces at the ends are meaningful."],
 ["CSV","The csv module handles commas and quoted fields. DictReader uses header names as keys. DictWriter writes rows using specified field names.","import csv\nwith open('people.csv', newline='', encoding='utf-8') as f:\n    for row in csv.DictReader(f):\n        print(row['name'])","Use newline='' when opening CSV files."],
 ["Binary files and images","Binary mode uses bytes. An image library can open, edit and save images. Keep the original file separate from the edited output.","with open('sample.bin', 'rb') as f:\n    data = f.read()\nprint(len(data))","Text mode tries to decode bytes and may fail on images."]
 ],
 checks:[
 ["What closes a file automatically?","with","print","return","A context manager closes the file when the block ends."],
 ["Which mode appends?","a","w","r","Append mode adds data at the end."],
 ["What does DictReader use as keys by default?","Header fields","Row numbers","File paths","The first CSV row supplies the headers."],
 ["Which mode reads bytes?","rb","rt","w","The b flag selects binary mode."],
 ["What can w mode do to an existing file?","Truncate it","Rename it","Make it read-only","Write mode truncates existing contents."]
 ],
 practice:["count_lines","Return the number of lines in a list of text lines, including empty lines.",[[[["a","b"]],2],[[[]],0],[[["","a",""]],3]]],
 tasks:[
 ["lines","Lines of Code","Line processing","Which lines should count under the prompt?","Consider whitespace-only lines and comments."],
 ["pizza","Pizza Py","CSV processing","How can you compare two sources with different row orders?","Review the headers and missing values."],
 ["scourgify","Scourgify","CSV writing","Which input fields map to the requested output columns?","Check how names are separated in the input."],
 ["shirt","Shirtificate","Image files","Which image is the background and which is the overlay?","Consider dimensions and transparency before combining them."]
 ]
},
{
 title:"Regular expressions",goal:"Recognize and extract patterns from text.",
 topics:[
 ["Patterns","The re module searches text using patterns. A dot matches most single characters. Character classes such as [0-9] match a range of characters.","import re\nprint(bool(re.search(r'[0-9]', 'Room 4')))","Raw strings keep backslashes useful for regex patterns."],
 ["Repeating and anchoring","A question mark makes the previous item optional. A plus matches one or more. A caret anchors the start and a dollar sign anchors the end.","import re\nprint(bool(re.fullmatch(r'[A-Z][0-9]+', 'A42')))","Use fullmatch when the entire string must fit."],
 ["Finding information","search finds a match anywhere. match starts at the beginning. findall collects matches. A match object can give the matched text through group().","import re\nm = re.search(r'[0-9]+', 'Room 42')\nif m:\n    print(m.group())","A failed search returns None."],
 ["Cleaning text","re.sub replaces matching text. Flags such as re.IGNORECASE can allow different letter cases. Try valid and invalid examples before trusting a pattern.","import re\nprint(re.sub(r' +', ' ', 'hi   there'))","A pattern that matches too much can erase useful text."]
 ],
 checks:[
 ["Which function requires the whole string to match?","fullmatch","search","sub","fullmatch checks the complete input."],
 ["What does + mean in a regex?","One or more","Zero or one","Exactly zero","Plus repeats the preceding item at least once."],
 ["What does search return if nothing matches?","None","False always","An empty list","A failed search returns None."],
 ["Which flag ignores letter case?","re.IGNORECASE","re.UPPER","re.CASE","IGNORECASE enables case-insensitive matching."],
 ["What does re.sub do?","Replaces matches","Counts files","Sorts text","It substitutes matching parts of a string."]
 ],
 practice:["first_number","Return the first sequence of digits in text as a string, or an empty string if none exists.",[[["Room 42"],"42"],[["no digits"],""],[["12 and 9"],"12"]]],
 tasks:[
 ["numb3rs","NUMB3RS","Pattern validation","What pieces make up a valid address?","Check both range limits and whole-input matching."],
 ["watch","Watch on YouTube","URL patterns","Which URL forms does the prompt accept?","Separate the video identifier from surrounding text."],
 ["working","Working 9 to 5","Time patterns","How can you distinguish a valid hour from an invalid one?","Consider optional minutes and AM/PM markers."],
 ["um","Um","Word boundaries","What is the difference between a whole word and part of a word?","Consider punctuation and letter case."],
 ["response","Response Validation","Text extraction","Where does the useful text start and end?","Check alternative forms and invalid inputs."]
 ]
},
{
 title:"Object-oriented programming",goal:"Bundle related data and behavior into classes.",
 topics:[
 ["Classes and instances","A class describes a kind of object. Calling the class creates an instance. Each instance can hold its own attributes.","class Lamp:\n    def __init__(self):\n        self.on = False\n\nlamp = Lamp()\nprint(lamp.on)","self refers to the particular object."],
 ["Methods","A method is a function defined in a class. Instance methods receive self and can read or change attributes.","class Lamp:\n    def __init__(self):\n        self.on = False\n    def light(self):\n        self.on = True","Call a method on the instance with a dot."],
 ["Properties","A property lets a method act like an attribute. A setter can validate values before storing them. Raise ValueError for an unacceptable value.","class Box:\n    def __init__(self):\n        self._size = 0\n    @property\n    def size(self):\n        return self._size","An underscore commonly marks internal storage by convention."],
 ["Class and static methods","A class method receives the class as cls. A static method does not automatically receive an instance or class. Choose the method based on the data it needs.","class Counter:\n    @staticmethod\n    def zero():\n        return 0","Keep per-object state in instance attributes."]
 ],
 checks:[
 ["What is an instance?","An object created from a class","A loop","A module","An instance is one particular object."],
 ["What does self refer to?","The current instance","The whole program","A module","self identifies the object receiving the method call."],
 ["Which method initializes an instance?","__init__","__main__","__name__","__init__ sets up instance state."],
 ["What can a property setter do?","Validate an assigned value","Import a module","Create a loop automatically","A setter can check a value before storing it."],
 ["What does a class method receive by convention?","cls","self only","Nothing","A class method receives the class."]
 ],
 practice:["StepCounter","Create class StepCounter with an initial count and an add(amount) method that updates and returns the count.",[[[0,3],3],[[5,2],7],[[4,-1],3]],"class"],
 tasks:[
 ["seasons","Seasons of Love","Dates and objects","Which date values do you need to compare?","Review datetime objects and exact formatting."],
 ["jar","Jar","Class state","What information belongs to each jar instance?","Think about validation when capacity changes or cookies are removed."],
 ["shirtificate","Shirtificate","Objects and PDFs","Which inputs does the certificate need?","Consider page layout and placing an image in a PDF."]
 ]
},
{
 title:"Et cetera",goal:"Explore type hints, command-line tools and more Python patterns.",
 topics:[
 ["Sets and constants","A set stores distinct items and supports fast membership checks. Constants are names conventionally written in uppercase. Python does not automatically prevent reassignment.","names = {'Ada', 'Ada', 'Lin'}\nprint(len(names))\nMAX_TRIES = 3","Sets do not preserve a meaningful display order."],
 ["Type hints and documentation","Type hints describe expected types. A docstring explains a function or class. Tools such as mypy can check hints without running the program.","def square(n: int) -> int:\n    \"\"\"Return the square of n.\"\"\"\n    return n * n","Type hints do not automatically validate values at runtime."],
 ["Arguments and unpacking","*args collects extra positional arguments into a tuple. **kwargs collects named arguments into a dictionary. argparse helps build command-line interfaces.","def total(*values):\n    return sum(values)\nprint(total(1, 2, 3))","Use clear names for command-line options."],
 ["Transforming sequences","A comprehension builds a collection from an iterable. enumerate supplies indexes with values. map transforms items and filter keeps items that pass a condition.","values = [1, 2, 3, 4]\neven = [n for n in values if n % 2 == 0]\nprint(even)","An iterator can be consumed only once."],
 ["Generators and recursion","A generator uses yield to produce values one at a time. A recursive function calls itself on a smaller problem and needs a stopping case.","def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1","Without a base case, recursion can exceed the recursion limit."]
 ],
 checks:[
 ["What does a set remove?","Duplicate items","All text","All numbers","A set contains distinct elements."],
 ["What does **kwargs collect?","Named arguments","Only integers","File contents","Named arguments are collected in a dictionary."],
 ["What produces values lazily?","yield","print","assert","yield pauses a generator between values."],
 ["What does enumerate provide?","Index and value","Only a length","Only a type","enumerate pairs each item with an index."],
 ["Do type hints enforce types automatically?","No","Always","Only for strings","Hints support tools and readers."]
 ],
 practice:["running_totals","Return a list of cumulative totals for the numbers in values.",[[[[1,2,3]],[1,3,6]],[[[]],[]],[[[4,-2,5]],[4,2,7]]],"iter"],
 tasks:[]
},
{
 title:"Final project",goal:"Plan, build, test and present a Python project of your own.",
 topics:[
 ["Choose a small idea","Pick a problem you can explain in one sentence. Decide who will use the program and what input and output look like. Start with a version you can finish.","def study_minutes(sessions):\n    return sum(sessions)","Avoid making the first version too large."],
 ["Split the work","Put the entry point in main and divide the work into at least three original functions. Each function should have a clear job.","def main():\n    print('Study tracker')\n\nif __name__ == '__main__':\n    main()","Keep input and output separate from calculation where possible."],
 ["Test and document","Write pytest tests for your functions. Include a normal case, an edge case and invalid input where appropriate. Document how to run your program.","def test_study_minutes():\n    assert study_minutes([20, 30]) == 50","Check the current official project requirements before submitting."],
 ["Present the result","Prepare the requested demonstration and describe what your program does. Follow the official submission instructions, including required files and video details.","print('Project ready for a demo')","Use the official project page for current deadlines and rules."]
 ],
 checks:[
 ["What is a good first project step?","Define a small problem","Write every feature at once","Skip testing","A small clear goal helps you finish."],
 ["Why split code into functions?","Make behavior easier to test","Avoid all variables","Remove all errors","Focused functions are easier to understand and test."],
 ["What should tests cover?","Normal and edge cases","Only one successful run","Only file names","Edge cases reveal unexpected behavior."],
 ["Where are submission requirements authoritative?","Official project page","An old screenshot","A random forum","Check the official instructions."],
 ["What should a demo show?","The program working","Your password","Unrelated code","Demonstrate the main features safely."]
 ],
 practice:["study_minutes","Return the total number of positive minutes in sessions. Ignore zero and negative entries.",[[[[20,30]],50],[[[]],0],[[[-2,5,0,10]],15]]],
 tasks:[]
}
);
